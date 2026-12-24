import type { Metadata } from 'next'
import { servicePages } from '@/shared/content/servicePages'
import { WorkshopPage } from '@/widgets/ServicePages/WorkshopPage'
import { servicePageMetadata } from '@/widgets/ServicePages/metadata'

export function generateMetadata(): Promise<Metadata> {
  return servicePageMetadata('/product/workshop', servicePages.workshop.meta)
}

export default function WorkshopRoute() {
  return <WorkshopPage />
}
