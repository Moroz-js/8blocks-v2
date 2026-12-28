import type { Metadata } from 'next'
import { servicePages } from '@/shared/content/servicePages'
import { PitchDeckPage } from '@/widgets/ServicePages/PitchDeckPage'
import { servicePageMetadata } from '@/widgets/ServicePages/metadata'

export function generateMetadata(): Promise<Metadata> {
  return servicePageMetadata('/services/pitch-deck', servicePages.pitchDeck.meta)
}

export default function PitchDeckRoute() {
  return <PitchDeckPage />
}
