import type { Metadata } from 'next'
import { rwaMethodology as content } from '@/shared/content/rwaMethodology'
import { siteConfig } from '@/shared/config/site'
import { lang } from '@/shared/i18n'
import { withPayloadPageMetadata } from '@/shared/lib/site-seo'
import { buildPageGraph } from '@/shared/lib/page-schema'
import { RwaMethodologyPage } from '@/widgets/RwaMethodology/RwaMethodologyPage'

const path = '/methodology/rwa'

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = content.meta
  return withPayloadPageMetadata(path, {
    title,
    description,
    alternates: { canonical: `${siteConfig.url.replace(/\/$/, '')}${path}` },
    openGraph: { type: 'article', title, description, url: path, images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: [siteConfig.ogImage] },
  })
}

export default function RwaMethodologyRoute() {
  const { title, description } = content.meta
  const schema = buildPageGraph({
    path,
    name: title,
    description,
    crumbs: [
      { name: lang === 'ru' ? 'Методология' : 'Methodology', path: '/methodology' },
      { name: content.hero.title, path },
    ],
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <RwaMethodologyPage content={content} />
    </>
  )
}
