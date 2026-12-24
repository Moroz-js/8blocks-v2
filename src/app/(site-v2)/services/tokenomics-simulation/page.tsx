import type { Metadata } from 'next'
import { servicePages } from '@/shared/content/servicePages'
import { SimulationPage } from '@/widgets/ServicePages/SimulationPage'
import { servicePageMetadata } from '@/widgets/ServicePages/metadata'

export function generateMetadata(): Promise<Metadata> {
  return servicePageMetadata('/services/tokenomics-simulation', servicePages.simulation.meta)
}

export default function TokenomicsSimulationRoute() {
  return <SimulationPage />
}
