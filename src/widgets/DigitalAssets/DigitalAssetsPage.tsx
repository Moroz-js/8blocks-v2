import type { ReactNode } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { AccentSurface, Button, ComparisonTable, Section } from '@/shared/ds'
import type { CountryId, DigitalAssetsContent } from '@/shared/content/digitalAssets'
import { BinaryGlyph } from '@/widgets/BinaryArt/BinaryGlyph'
import { ServiceFaq } from '@/widgets/ServicePages/blocks/ServiceFaq'
import { ServiceHero } from '@/widgets/ServicePages/blocks/ServiceHero'
import { PracticeCases } from '@/widgets/Tokenization/PracticeCases'
import { StepsRail } from '@/widgets/Tokenization/StepsRail'
import { StructureCards } from '@/widgets/Tokenization/StructureCards'
import { external } from '@/widgets/Tokenization/Sourced'
import land1 from '@/widgets/Tokenization/assets/land-1.webp'
import land2 from '@/widgets/Tokenization/assets/land-2.webp'
import land3 from '@/widgets/Tokenization/assets/land-3.webp'
import land4 from '@/widgets/Tokenization/assets/land-4.webp'
import land5 from '@/widgets/Tokenization/assets/land-5.webp'
import { FLAGS } from './flags'
import { Jurisdictions } from './Jurisdictions'
import hero from './assets/hero.webp'
import dubai from './assets/dubai.webp'
import srcMoney from './assets/src-money.webp'
import srcJustice from './assets/src-justice.webp'
import styles from './DigitalAssetsPage.module.scss'

const STEP_IMAGES = [land1, land2, land3, land4, land5]
const MARKET_IMAGES = [srcMoney, srcJustice]
const MARKET_FLAGS: CountryId[] = ['us', 'eu']
const DEPTH_GLYPHS = ['compass', 'crane', 'team']
/** The middle depth is the recommended one. */
const FEATURED_DEPTH = 1
const GRID_GLYPHS = ['clock', 'coin', 'flag', 'kettlebell']
const LIST_GLYPHS = ['gear', 'blueprint', 'orbit', 'twin']

/** Asset kinds under the readiness CTA: real estate, commodities, funds, stablecoin, your case. */
const CHIP_ICONS: ReactNode[] = [
  <path key="house" d="M12 2.5 22 10.6V21.5h-7v-6.5H9v6.5H2V10.6z" />,
  <g key="gold">
    <path d="M7.2 3.5h9.6l2.2 7H5z" />
    <path d="M4.2 12.5h15.6l2.7 8H1.5z" />
  </g>,
  <g key="funds">
    <rect x="2.5" y="12" width="5" height="9.5" rx="1" />
    <rect x="9.5" y="3" width="5" height="18.5" rx="1" />
    <rect x="16.5" y="8" width="5" height="13.5" rx="1" />
  </g>,
  <path
    key="coin"
    fillRule="evenodd"
    d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21Zm-1 3.5v1.6c-1.9.4-3.1 1.6-3.1 3.3 0 2 1.5 2.8 3.5 3.3l.9.2c1.3.3 1.8.7 1.8 1.4 0 .8-.8 1.4-2.1 1.4-1.4 0-2.3-.6-2.6-1.6H7.5c.3 2 1.6 3.2 3.5 3.5V19h2v-1.5c2.1-.3 3.4-1.6 3.4-3.4 0-2-1.4-2.8-3.6-3.3l-.9-.2c-1.2-.3-1.7-.6-1.7-1.3 0-.7.7-1.2 1.8-1.2s1.9.5 2.1 1.4h1.9c-.2-1.8-1.5-3-3.3-3.3V5Z"
  />,
  <path key="plus" d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z" />,
]

const lines = (text: string) => <span className={styles.lines}>{text}</span>

function Source({ id, place, date, className }: { id: CountryId; place: string; date: string; className?: string }) {
  return (
    <p className={clsx(styles.source, className)}>
      <span className={styles.sourceFlag} aria-hidden="true">
        {FLAGS[id]}
      </span>
      <span>{place}</span>
      <span aria-hidden="true">·</span>
      <span>{date}</span>
    </p>
  )
}

export function DigitalAssetsPage({ content }: { content: DigitalAssetsContent }) {
  const { hero: heroContent, compare, jurisdictions, market, depths, blocks, check } = content

  return (
    <>
      <ServiceHero image={hero} className={styles.hero} layout="spread" titleSize={heroContent.titleSize} title={heroContent.title}>
        <Button href={heroContent.action.href} {...external(heroContent.action.href)}>
          {heroContent.action.label}
        </Button>
      </ServiceHero>

      <Section
        titleSize="h4"
        title={
          <>
            {compare.title}
            <br />
            <span className={styles.muted}>{compare.accent}</span>
          </>
        }
      >
        <ComparisonTable
          caption={compare.caption}
          columns={compare.columns}
          rows={compare.rows.map((row) => ({ label: row.label, values: row.values.map(lines) }))}
          highlight={0}
          accent
        />
      </Section>

      <StructureCards content={content.structures} />

      <Section title={jurisdictions.title} align="center" className={styles.jurisdictions}>
        <Jurisdictions content={jurisdictions} />
      </Section>

      <Section>
        <p className={styles.summary}>
          {jurisdictions.summary.lead} <span className={styles.muted}>{jurisdictions.summary.rest}</span>
        </p>
        <div className={styles.market}>
          <article className={styles.marketLead}>
            <Image src={dubai} alt="" fill sizes="(max-width: 640px) 100vw, 600px" className={styles.marketImage} />
            <Source id="ae" place={market.lead.place} date={market.lead.date} />
            <h3 className={styles.marketLeadTitle}>{market.lead.title}</h3>
            <p className={styles.marketLeadText}>{market.lead.description}</p>
            <Button href={market.lead.href} target="_blank" rel="noopener noreferrer" className={styles.marketLeadAction}>
              {market.source}
            </Button>
          </article>
          <div className={styles.marketList}>
            {market.items.map((item, i) => (
              <article key={item.title} className={styles.marketCard}>
                <Image src={MARKET_IMAGES[i]} alt="" fill sizes="(max-width: 640px) 100vw, 600px" className={styles.marketImage} />
                <div className={styles.marketText}>
                  <h3 className={styles.marketTitle}>{item.title}</h3>
                  <p className={styles.marketDescription}>{item.description}</p>
                </div>
                <div className={styles.marketFoot}>
                  <Button variant="tertiary" href={item.href} target="_blank" rel="noopener noreferrer">
                    {market.source}
                  </Button>
                  <Source id={MARKET_FLAGS[i]} place={item.place} date={item.date} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section title={depths.title} titleSize="h4" align="center">
        <ul className={styles.depths}>
          {depths.items.map((depth, i) => {
            const featured = i === FEATURED_DEPTH
            return (
              <li key={depth.title} className={styles.depth}>
                {featured && <span className={styles.badge}>{depths.badge}</span>}
                <div className={styles.depthHead}>
                  <h3 className={styles.depthTitle}>{depth.title}</h3>
                  <p className={styles.depthSubtitle}>{depth.subtitle}</p>
                </div>
                <div className={styles.depthGlyph} aria-hidden="true">
                  <BinaryGlyph shape={DEPTH_GLYPHS[i]} os={0.92} />
                </div>
                <dl className={styles.depthFacts}>
                  <div>
                    <dt>{depths.labels.provide}</dt>
                    <dd>{depth.provide}</dd>
                  </div>
                  <div>
                    <dt>{depths.labels.executes}</dt>
                    <dd>{depth.executes}</dd>
                  </div>
                  <div className={styles.depthEnds}>
                    <dt>{depths.labels.ends}</dt>
                    <dd>{depth.ends}</dd>
                  </div>
                </dl>
                <Button
                  variant={featured ? 'primary' : 'secondary'}
                  href={depths.action.href}
                  {...external(depths.action.href)}
                  fullWidth
                >
                  {depths.action.label}
                </Button>
              </li>
            )
          })}
        </ul>
      </Section>

      <StepsRail content={content.steps} images={STEP_IMAGES} />

      <PracticeCases content={content.practice} />

      <Section title={blocks.title} titleSize="h4">
        <div className={styles.blocks}>
          <ul className={styles.blocksGrid}>
            {blocks.items.slice(0, 4).map((item, i) => (
              <li key={item.title} className={styles.block}>
                <div className={styles.blockGlyph} aria-hidden="true">
                  <BinaryGlyph shape={GRID_GLYPHS[i]} ox={0.25} oy={0.36} os={0.5} />
                </div>
                <div className={styles.blockText}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.blockDescription}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className={styles.blocksList}>
            {blocks.items.slice(4).map((item, i) => (
              <li key={item.title} className={clsx(styles.block, styles.blockRow)}>
                <div className={styles.blockGlyph} aria-hidden="true">
                  <BinaryGlyph shape={LIST_GLYPHS[i]} ox={0.2} oy={0.5} os={0.78} />
                </div>
                <div className={styles.blockText}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.blockDescription}>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className={styles.check}>
          <AccentSurface />
          <div className={styles.checkGlyph} aria-hidden="true">
            <BinaryGlyph shape="target" />
          </div>
          <h2 className={styles.checkTitle}>{check.title}</h2>
          <ul className={styles.chips}>
            {check.chips.map((chip, i) => (
              <li key={chip} className={styles.chip}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {CHIP_ICONS[i]}
                </svg>
                {chip}
              </li>
            ))}
          </ul>
          <Button href={check.action.href} className={styles.checkAction}>
            {check.action.label}
          </Button>
        </div>
      </Section>

      <ServiceFaq title={content.faq.title} items={content.faq.items} footer={content.faq.footer} />
    </>
  )
}
