import clsx from 'clsx'
import { AccentSurface, Cta } from '@/shared/ds'
import type { RwaMethodologyContent } from '@/shared/content/rwaMethodology'
import { BinaryScene } from '@/widgets/BinaryArt/BinaryScene'
import { MethodologyToc } from '@/widgets/MethodologyPage/MethodologyToc'
import m from '@/widgets/MethodologyPage/MethodologyPage.module.scss'
import hero from '@/widgets/ServicePages/blocks/ServiceHero.module.scss'
import { conveyorSvg } from './art/conveyor'
import { flagsSvg } from './art/flags'
import { reportSvg } from './art/report'
import { GRADES, SCALE, localizeSvg } from './grades'
import { BlocksRadar } from './Radar'
import { RatingCalculator } from './RatingCalculator'
import styles from './RwaMethodology.module.scss'

const SECTION_IDS = ['question', 'blocks', 'scale', 'grades', 'red-flags', 'process', 'calculator', 'report', 'reply', 'limits']

function Note({ lead, children }: { lead?: string; children: string }) {
  return (
    <p className={m.directAnswer}>
      {lead && <strong className={styles.lead}>{lead}</strong>} {children}
    </p>
  )
}

function Art({ svg, attr, dict }: { svg: string; attr: string; dict: Record<string, string> }) {
  return <div className={styles.art} {...{ [attr]: '' }} dangerouslySetInnerHTML={{ __html: localizeSvg(svg, dict) }} />
}

/** RWA token audit methodology (project 2 «RWA Audit Methodology»). */
export function RwaMethodologyPage({ content }: { content: RwaMethodologyContent }) {
  const { intro, blocks, scale, grades, flags, process, reply, limits, cta } = content
  const toc = content.toc.map((label, i) => [label, SECTION_IDS[i]] as const)

  return (
    <article className={m.page}>
      <header className={m.hero} data-under-header>
        <BinaryScene scene="gold-bars" className={styles.heroArt} />
        <div className={clsx(hero.glow, styles.glow)} aria-hidden="true" />
        <div className={m.heroFade} aria-hidden="true" />
        <div className={m.heroText}>
          <h1 className={m.title}>{content.hero.title}</h1>
          <p className={clsx(m.lead, styles.heroLead)}>{content.hero.lead}</p>
        </div>
        <p className={m.meta}>{content.hero.byline}</p>
      </header>

      <div className={clsx(m.layout, styles.layout)}>
        <MethodologyToc label={content.tocLabel} items={toc} />

        <div className={m.content}>
          <section id="question" className={m.section}>
            <h2>{intro.title}</h2>
            <p>{intro.text}</p>
            <blockquote className={m.pullQuote}>
              <AccentSurface />
              {intro.quote}
            </blockquote>
          </section>

          <section id="blocks" className={m.section}>
            <h2>{blocks.title}</h2>
            <p>{blocks.text}</p>
            <BlocksRadar labels={blocks.labels} tips={blocks.tips} title={blocks.title} />
            <Note>{blocks.note}</Note>
          </section>

          <section id="scale" className={m.section}>
            <h2>{scale.title}</h2>
            <p>{scale.text}</p>
            <div className={styles.scale}>
              {SCALE.map(([score, grade], i) => (
                <div key={score} className={styles.scaleCard} data-grade={grade}>
                  <b>{score}</b>
                  <span>{scale.labels[i]}</span>
                </div>
              ))}
            </div>
            <Note>{scale.note}</Note>
            <p>{scale.extra}</p>
          </section>

          <section id="grades" className={m.section}>
            <h2>{grades.title}</h2>
            <p>{grades.text}</p>
            <div className={styles.grades}>
              {GRADES.map(([key, range]) => (
                <div key={key} className={styles.grade} data-grade={key}>
                  <b>{key}</b>
                  <span>{range}</span>
                </div>
              ))}
            </div>
            <div className={styles.formula}>
              <span>{grades.formulaLabel}</span>
              {grades.formula}
            </div>
          </section>

          <section id="red-flags" className={m.section}>
            <h2>{flags.title}</h2>
            <p>{flags.text}</p>
            <Art svg={flagsSvg} attr="data-flags-ill" dict={content.art} />
          </section>

          <section id="process" className={m.section}>
            <h2>{process.title}</h2>
            <p>{process.text}</p>
            <Art svg={conveyorSvg} attr="data-conveyor" dict={content.art} />
            {process.notes.map((note) => (
              <Note key={note.lead} lead={note.lead}>
                {note.text}
              </Note>
            ))}
          </section>

          <section id="calculator" className={m.section}>
            <h2>{content.calculator.title}</h2>
            <p>{content.calculator.text}</p>
            <RatingCalculator content={content.calculator} />
          </section>

          <section id="report" className={m.section}>
            <h2>{content.report.title}</h2>
            <Art svg={reportSvg} attr="data-report-folder" dict={content.art} />
          </section>

          <section id="reply" className={m.section}>
            <h2>{reply.title}</h2>
            <p>{reply.text}</p>
          </section>

          <section id="limits" className={m.section}>
            <h2>{limits.title}</h2>
            {limits.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        </div>
      </div>

      <div className={m.wide}>
        <Cta variant="left" size="md" className={styles.cta} title={cta.title} description={cta.description} primary={cta.primary} secondary={cta.secondary} />
      </div>
    </article>
  )
}
