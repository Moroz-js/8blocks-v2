import Image, { type StaticImageData } from 'next/image'
import { AccentSurface, Button, Cta, Faq, Section } from '@/shared/ds'
import type { InfraLogoId, TokenizationCountryContent, TokenizationCountryId } from '@/shared/content/tokenization'
import { contactFormContent } from '@/shared/content/contactPage'
import { uiStrings } from '@/shared/content/uiStrings'
import { ContactForm } from '@/features/contactForm/ContactForm'
import { ServiceHero } from '@/widgets/ServicePages/blocks/ServiceHero'
import { FLAGS, type FlagId } from '@/widgets/DigitalAssets/flags'
import { ListCheckIcon } from './icons'
import { PracticeCases } from './PracticeCases'
import { SourceChips, Sourced, external } from './Sourced'
import { StepsRail } from './StepsRail'
import { StructureCards } from './StructureCards'
import heroDe from './assets/hero-de.webp'
import heroCh from './assets/hero-ch.webp'
import heroEs from './assets/hero-es.webp'
import heroLi from './assets/hero-li.webp'
import officeBerlin from './assets/office-berlin.webp'
import officeZug from './assets/office-zug.webp'
import step1 from './assets/step-1.webp'
import step2 from './assets/step-2.webp'
import step3 from './assets/step-3.webp'
import step4 from './assets/step-4.webp'
import step5 from './assets/step-5.webp'
import step6 from './assets/step-6.webp'
import team1 from './assets/team-1.webp'
import team2 from './assets/team-2.webp'
import team3 from './assets/team-3.webp'
import team4 from './assets/team-4.webp'
import logo360x from './assets/logos/logo-360x.svg'
import logoAktionariat from './assets/logos/logo-aktionariat.svg'
import logoBankfrick from './assets/logos/logo-bankfrick.svg'
import logoBitbond from './assets/logos/logo-bitbond.webp'
import logoBrickken from './assets/logos/logo-brickken.webp'
import logoCashlink from './assets/logos/logo-cashlink.svg'
import logoHauck from './assets/logos/logo-hauck-mark.webp'
import logoLcx from './assets/logos/logo-lcx.svg'
import logoOnyze from './assets/logos/logo-onyze.webp'
import logoSecuritize from './assets/logos/logo-securitize.svg'
import logoSeturionx from './assets/logos/logo-seturionx.svg'
import logoSix from './assets/logos/logo-six.svg'
import logoTangany from './assets/logos/logo-tangany.svg'
import logoTaurus from './assets/logos/logo-taurus.webp'
import logoTokencity from './assets/logos/logo-tokencity.svg'
import logoUrsus3 from './assets/logos/logo-ursus3.webp'
import styles from './CountryPage.module.scss'

const HEROES: Record<TokenizationCountryId, { image: StaticImageData; className: string }> = {
  germany: { image: heroDe, className: styles.heroDe },
  switzerland: { image: heroCh, className: styles.heroCh },
  spain: { image: heroEs, className: styles.heroEs },
  liechtenstein: { image: heroLi, className: styles.heroLi },
}

export const COUNTRY_FLAGS: Record<TokenizationCountryId, FlagId> = {
  germany: 'de',
  switzerland: 'ch',
  spain: 'es',
  liechtenstein: 'li',
}

const OFFICES = { berlin: officeBerlin, zug: officeZug }
const TEAM = [team1, team2, team3, team4]
const STEPS = [step1, step2, step3, step4, step5, step6]

/** Logo art and its height in the mockup, px. `mark` — a square sign set next to the wordmark. */
const LOGOS: Record<InfraLogoId, { src: StaticImageData; height: number; mark?: boolean }> = {
  cashlink: { src: logoCashlink, height: 26 },
  tangany: { src: logoTangany, height: 24 },
  hauck: { src: logoHauck, height: 34, mark: true },
  bitbond: { src: logoBitbond, height: 28 },
  '360x': { src: logo360x, height: 30 },
  aktionariat: { src: logoAktionariat, height: 22 },
  taurus: { src: logoTaurus, height: 20 },
  six: { src: logoSix, height: 26 },
  seturionx: { src: logoSeturionx, height: 24 },
  ursus3: { src: logoUrsus3, height: 32 },
  onyze: { src: logoOnyze, height: 22 },
  tokencity: { src: logoTokencity, height: 16 },
  brickken: { src: logoBrickken, height: 26 },
  securitize: { src: logoSecuritize, height: 24 },
  lcx: { src: logoLcx, height: 40 },
  bankfrick: { src: logoBankfrick, height: 34 },
}

/** Accent bar with one action: «Not sure which structure fits?». */
export function Nudge({ title, action }: TokenizationCountryContent['nudge']) {
  return (
    <div className={styles.nudgeWrap}>
      <div className={styles.nudge}>
        <AccentSurface />
        <h2 className={styles.nudgeTitle}>{title}</h2>
        <Button href={action.href} {...external(action.href)}>
          {action.label}
        </Button>
      </div>
    </div>
  )
}

function Infra({ content }: { content: TokenizationCountryContent['infra'] }) {
  return (
    <Section titleSize="h4" title={content.title} description={content.description}>
      <ul className={styles.logos} style={{ gridTemplateColumns: `repeat(${content.items.length}, minmax(0, 1fr))` }}>
        {content.items.map((item) => {
          const logo = item.logo && LOGOS[item.logo]
          return (
            <li key={item.name} className={styles.logoCard}>
              <span className={styles.logoArt}>
                {logo && (
                  <Image
                    src={logo.src}
                    alt={logo.mark ? '' : item.name}
                    height={logo.height}
                    style={{ width: logo.mark ? logo.height : 'auto', height: logo.height }}
                    className={styles.logo}
                  />
                )}
                {item.wordmark && <span className={styles.wordmark}>{item.wordmark}</span>}
              </span>
              <span className={styles.logoLabel}>{item.label}</span>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

function Role({ content }: { content: TokenizationCountryContent['role'] }) {
  return (
    <Section titleSize="h4" title={content.title}>
      <div className={styles.role}>
        <div className={styles.gets}>
          <h3 className={styles.getsTitle}>{content.getsTitle}</h3>
          <ul className={styles.getsList}>
            {content.gets.map((item) => (
              <li key={item}>
                {ListCheckIcon}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className={styles.roles}>
          {content.roles.map((role) => (
            <li key={role.title} className={styles.roleCard}>
              <span className={styles.roleTitle}>{role.title}</span>
              <span className={styles.roleText}>{role.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.roleBar}>
        <p>{content.bar}</p>
        <Button href={content.action.href} {...external(content.action.href)}>
          {content.action.label}
        </Button>
      </div>
    </Section>
  )
}

function Office({ content }: { content: NonNullable<TokenizationCountryContent['office']> }) {
  return (
    <Section>
      <div className={styles.office}>
        <Image src={OFFICES[content.city]} alt="" fill sizes="(max-width: 640px) 200vw, (max-width: 1280px) 100vw, 1200px" className={styles.officeImage} />
        <h2 className={styles.officeTitle}>{content.title}</h2>
        <p className={styles.officeAddress}>{content.address}</p>
        <div className={styles.officeActions}>
          <Button href={content.primary.href}>{content.primary.label}</Button>
          <Button variant="tertiary" href={content.map.href} {...external(content.map.href)}>
            {content.map.label}
          </Button>
        </div>
        <div className={styles.team} aria-hidden="true">
          {TEAM.map((photo, i) => (
            <span key={i} className={styles.avatar}>
              <Image src={photo} alt="" fill sizes="48px" />
            </span>
          ))}
          <span className={styles.more}>{content.more}</span>
        </div>
      </div>
    </Section>
  )
}

export function CountryPage({ id, content }: { id: TokenizationCountryId; content: TokenizationCountryContent }) {
  const { hero, facts, limits, faq, cta, request } = content
  const flag = FLAGS[COUNTRY_FLAGS[id]]

  return (
    <>
      <ServiceHero
        image={HEROES[id].image}
        className={HEROES[id].className}
        layout="spread"
        titleSize="md"
        title={hero.title}
        description={hero.description}
      >
        <Button href={hero.primary.href} {...external(hero.primary.href)}>
          {hero.primary.label}
        </Button>
        <Button variant="tertiary" href={hero.secondary.href}>
          {hero.secondary.label}
        </Button>
      </ServiceHero>

      <div className={styles.facts}>
        {facts.map((fact) => (
          <div key={fact.value} className={styles.fact}>
            <p className={styles.factValue}>{fact.value}</p>
            <p className={styles.factLabel}>
              {fact.label}
              <SourceChips sources={fact.sources} />
            </p>
          </div>
        ))}
      </div>

      <StructureCards id="structures" content={content.structures} flag={flag} />
      <Nudge {...content.nudge} />

      <section className={styles.limitsSection}>
        <h2 className={styles.limitsTitle}>{limits.title}</h2>
        <div id="limits" className={styles.limits}>
          {limits.items.map((item) => (
            <div key={item.value} className={styles.limit}>
              <div className={styles.limitCost}>
                <span className={styles.limitLabel}>{limits.costLabel}</span>
                <span className={styles.limitPrice}>{item.cost}</span>
              </div>
              <div className={styles.limitMain}>
                <span className={styles.limitValue}>{item.value}</span>
                <Sourced value={item.text} className={styles.limitText} />
              </div>
              <div className={styles.limitDocs}>
                <span>{limits.docsLabel}</span>
                <ul>
                  {item.docs.map((doc) => (
                    <li key={doc.text}>
                      <Sourced value={doc} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <p className={styles.limitsNote}>{limits.note}</p>
      </section>

      <StepsRail id="steps" content={content.steps} images={STEPS} />
      <Infra content={content.infra} />
      <Role content={content.role} />
      <PracticeCases content={content.practice} />
      {content.office && <Office content={content.office} />}

      <Section narrow id="faq">
        <div className={styles.faq}>
          <h2 className={styles.faqTitle}>{faq.title}</h2>
          <Faq
            items={faq.items.map((item) => ({ question: item.question, answer: <Sourced value={item.answer} /> }))}
            footer={faq.note}
          />
        </div>
      </Section>

      <Section narrow className={styles.ctaSection}>
        <Cta variant="center" title={cta.title} description={cta.description} primary={cta.primary} secondary={cta.secondary} />
      </Section>

      <Section narrow className={styles.requestSection}>
        <div className={styles.request}>
          <div className={styles.requestIntro}>
            <h2 className={styles.requestTitle}>{request.title}</h2>
            <p className={styles.requestText}>{request.description}</p>
          </div>
          <ContactForm text={{ ...contactFormContent, submitLabel: request.submit, requiredError: uiStrings.formRequired }} />
        </div>
      </Section>
    </>
  )
}
