import { Button, Cta, Section } from '@/shared/ds'
import { servicePages } from '@/shared/content/servicePages'
import { ServiceHero } from './blocks/ServiceHero'
import { GlyphCards } from './blocks/GlyphCards'
import { StrategyDiagram } from './blocks/StrategyDiagram'
import { IconCardGrid } from './blocks/IconCardGrid'
import { StepsCarousel } from './blocks/StepsCarousel'
import { UseCases } from './blocks/UseCases'
import { ServiceFaq } from './blocks/ServiceFaq'
import dv1 from './assets/sc-dv-1.svg'
import dv2 from './assets/sc-dv-2.svg'
import dv3 from './assets/sc-dv-3.svg'
import dv4 from './assets/sc-dv-4.svg'
import dv5 from './assets/sc-dv-5.svg'
import dv6 from './assets/sc-dv-6.svg'

const { common, consulting: page } = servicePages

const PAIN_GLYPHS = [
  { shape: 'compass', oy: 0.5, os: 0.9 },
  { shape: 'target', oy: 0.5, os: 0.9 },
  { shape: 'team', oy: 0.5, os: 0.9 },
  { shape: 'clock', oy: 0.5, os: 0.85 },
]

const DELIVER_ICONS = [dv1, dv2, dv3, dv4, dv5, dv6]

export function ConsultingPage() {
  return (
    <>
      <ServiceHero scene="hand-coins" artTop={-110} titleSize="md" title={page.hero.title} description={page.hero.description}>
        <Button href={common.bookCall.href}>{common.bookCall.label}</Button>
      </ServiceHero>

      <Section title={page.pains.title} description={page.pains.description}>
        <GlyphCards
          columns={2}
          height={300}
          glyph={{ height: 215 }}
          items={page.pains.items.map((item, i) => ({ ...item, glyph: PAIN_GLYPHS[i] }))}
        />
      </Section>

      <StrategyDiagram title={page.strategy.title} description={page.strategy.description} stages={page.strategy.stages} />

      <IconCardGrid
        title={page.deliver.title}
        columns={3}
        groups={[
          {
            items: page.deliver.items.map((item, i) => ({
              title: item.label,
              description: item.text,
              icon: DELIVER_ICONS[i],
            })),
          },
        ]}
      />

      <StepsCarousel title={common.howWeWork} steps={page.steps} labels={common.stepsLabels} numbering="padded" />

      <UseCases title={page.useCases.title} tabsLabel={page.useCases.tabsLabel} items={page.useCases.items} />

      <ServiceFaq title={common.faq.title} items={page.faq} footer={common.faq.footer} />

      <Section>
        <Cta size="md" title={page.finalCta.title} primary={common.bookCall} />
      </Section>
    </>
  )
}
