import type { Metadata } from 'next'
import { forAiAgents as content } from '@/shared/content/forAiAgents'
import { siteConfig } from '@/shared/config/site'
import { withPayloadPageMetadata } from '@/shared/lib/site-seo'
import { buildPageGraph } from '@/shared/lib/page-schema'
import { ForAiAgentsPage } from '@/widgets/ForAiAgents/ForAiAgentsPage'

const path = '/for-ai-agents'

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = content.meta
  return withPayloadPageMetadata(path, {
    title,
    description,
    alternates: { canonical: `${siteConfig.url.replace(/\/$/, '')}${path}` },
    openGraph: { title, description, url: path, images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: [siteConfig.ogImage] },
  })
}

export default function ForAiAgentsRoute() {
  const { title, description } = content.meta
  const schema = buildPageGraph({
    path,
    name: title,
    description,
    crumbs: [{ name: title, path }],
    faq: content.faq.items,
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ForAiAgentsPage content={content} />
    </>
  )
}
