import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TOKENIZATION_COUNTRIES, tokenization, type TokenizationCountryId } from '@/shared/content/tokenization'
import { siteConfig } from '@/shared/config/site'
import { lang } from '@/shared/i18n'
import { withPayloadPageMetadata } from '@/shared/lib/site-seo'
import { buildPageGraph, serviceNode } from '@/shared/lib/page-schema'
import { CountryPage } from '@/widgets/Tokenization/CountryPage'

export const dynamicParams = false

export function generateStaticParams() {
  return TOKENIZATION_COUNTRIES.map((country) => ({ country }))
}

type Props = { params: Promise<{ country: string }> }

const isCountry = (value: string): value is TokenizationCountryId =>
  (TOKENIZATION_COUNTRIES as readonly string[]).includes(value)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params
  if (!siteConfig.digitalAssetsEnabled || !isCountry(country)) {
    return { title: 'Not Found', robots: { index: false, follow: false } }
  }
  const path = `/product/tokenization/${country}`
  const { title, description } = tokenization[country].meta
  return withPayloadPageMetadata(path, {
    title,
    description,
    alternates: { canonical: `${siteConfig.url.replace(/\/$/, '')}${path}` },
    openGraph: { title, description, url: path, images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title, description, images: [siteConfig.ogImage] },
  })
}

export default async function TokenizationCountryRoute({ params }: Props) {
  const { country } = await params
  if (!siteConfig.digitalAssetsEnabled || !isCountry(country)) notFound()

  const content = tokenization[country]
  const path = `/product/tokenization/${country}`
  const { title, description } = content.meta
  const schema = buildPageGraph({
    path,
    name: title,
    description,
    crumbs: [
      { name: lang === 'ru' ? 'Консалтинг по токенизации' : 'Tokenization Consulting', path: '/product/digital-assets' },
      { name: content.label, path },
    ],
    faq: content.faq.items.map((item) => ({ question: item.question, answer: item.answer.text })),
    extra: [
      serviceNode(path, {
        name: content.label,
        serviceType: lang === 'ru' ? 'Консалтинг по токенизации активов' : 'Asset tokenization consulting',
        description,
        audience: lang === 'ru' ? 'Владельцы бизнеса и реальных активов' : 'Owners of established businesses and real assets',
      }),
    ],
  })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <CountryPage id={country} content={content} />
    </>
  )
}
