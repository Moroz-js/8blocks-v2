import type { Metadata } from 'next'
import { servicePages } from '@/shared/content/servicePages'
import { WhitepaperPage } from '@/widgets/ServicePages/WhitepaperPage'
import { servicePageMetadata } from '@/widgets/ServicePages/metadata'

export function generateMetadata(): Promise<Metadata> {
  return servicePageMetadata('/services/whitepaper-writing', servicePages.whitepaper.meta)
}

export default function WhitepaperWritingRoute() {
  return <WhitepaperPage />
}
