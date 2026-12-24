import { Button, Cta, Roadmap, Section } from '@/shared/ds'
import { servicePages } from '@/shared/content/servicePages'
import { ServiceHero } from './blocks/ServiceHero'
import { GlyphCards } from './blocks/GlyphCards'
import { IconCardGrid } from './blocks/IconCardGrid'
import { MiniApp } from './blocks/MiniApp'
import { ServiceFaq } from './blocks/ServiceFaq'
import gi1 from './assets/tk-gi-1.svg'
import gi2 from './assets/tk-gi-2.svg'
import gi3 from './assets/tk-gi-3.svg'
import gi4 from './assets/tk-gi-4.svg'
import gi5 from './assets/tk-gi-5.svg'
import gi6 from './assets/tk-gi-6.svg'
import gi7 from './assets/tk-gi-7.svg'
import gi8 from './assets/tk-gi-8.svg'

const { common, tokenomics: page } = servicePages

const PAIN_GLYPHS = [
  { shape: 'plugout', oy: 0.5, os: 0.92 },
  { shape: 'gauge', oy: 0.5, os: 0.9 },
  { shape: 'drain', oy: 0.47, os: 0.98 },
  { shape: 'crackedcoin', oy: 0.48, os: 0.9 },
]

const APPROACH_GLYPHS = [
  { shape: 'cube', oy: 0.5, os: 0.49 },
  { shape: 'orbit', oy: 0.5, os: 0.47 },
  { shape: 'gear', oy: 0.5, os: 0.71 },
  { shape: 'crane', oy: 0.5, os: 0.43 },
]

const WORK_ICONS = [gi1, gi2, gi3, gi4]
const DIST_ICONS = [gi5, gi6, gi7, gi8]

export function TokenomicsPage() {
  return (
    <>
      <ServiceHero scene="coin-stacks" artTop={90} title={page.hero.title} description={page.hero.description}>
        <Button href={common.bookCall.href}>{common.bookCall.label}</Button>
      </ServiceHero>

      <Section title={page.pains.title}>
        <GlyphCards
          columns={2}
          height={300}
          glyph={{ height: 215 }}
          items={page.pains.items.map((item, i) => ({ ...item, glyph: PAIN_GLYPHS[i] }))}
        />
      </Section>

      <Section title={page.approach.title} description={page.approach.description} align="center">
        <GlyphCards
          columns={4}
          height={560}
          glyph={{ height: 380 }}
          text="under"
          align="center"
          accent
          items={page.approach.items.map((item, i) => ({ ...item, glyph: APPROACH_GLYPHS[i] }))}
        />
      </Section>

      <IconCardGrid
        title={page.parts.title}
        description={page.parts.description}
        centered
        columns={4}
        groups={[
          {
            label: page.parts.workLabel,
            items: page.parts.workItems.map((item, i) => ({
              title: item.title,
              description: item.description,
              icon: WORK_ICONS[i],
            })),
          },
          {
            label: page.parts.distLabel,
            items: page.parts.distItems.map((item, i) => ({
              title: item.title,
              description: item.description,
              icon: DIST_ICONS[i],
            })),
          },
        ]}
        footnote={page.parts.footnote}
      />

      <Section title={common.howWeWork}>
        <Roadmap steps={page.steps} columns={5} numbering="padded" />
      </Section>

      <MiniApp copy={page.calculator} />

      <Section>
        <Cta size="md" title={page.cta.title} description={page.cta.description} primary={common.bookCall} />
      </Section>

      <ServiceFaq title={common.faq.title} items={page.faq} footer={common.faq.footer} />
    </>
  )
}
