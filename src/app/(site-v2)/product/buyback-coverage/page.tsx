import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { buybackCoverageContent as content } from '@/shared/content/en/dealTools'
import { siteConfig } from '@/shared/config/site'
import { lang } from '@/shared/i18n'
import { withPayloadPageMetadata } from '@/shared/lib/site-seo'
import { buildPageGraph } from '@/shared/lib/page-schema'
import { BuybackCoveragePage } from '@/widgets/DealTools/BuybackCoveragePage'

const path = '/product/buyback-coverage'

export async function generateMetadata(): Promise<Metadata> {
  if (lang !== 'en') {
    return { title: 'Not Found', robots: { index: false, follow: false } }
  }
  const { title, description } = content.meta
  return withPayloadPageMetadata(path, {
    title,
    description,
    alternates: { canonical: `${siteConfig.url.replace(/\/$/, '')}${path}` },
    openGraph: { title, description, url: path, images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: [siteConfig.ogImage] },
  })
}

export default function BuybackCoverageRoute() {
  if (lang !== 'en') notFound()

  const { title, description } = content.meta
  const schema = buildPageGraph({
    path,
    name: title,
    description,
    crumbs: [{ name: content.hero.title, path }],
    faq: [...content.faq.items],
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <BuybackCoveragePage content={content} />
    </>
  )
}
