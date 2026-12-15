import { describe, expect, it } from 'vitest'
import { breadcrumbTrail } from '../breadcrumbs'

const labels = {
  '/product/digital-assets': 'Tokenization Consulting',
  '/product/tokenization/germany': 'Tokenization in Germany',
  '/methodology': 'Methodology',
  '/methodology/rwa': 'RWA Methodology',
  '/learn/token-vesting-benchmarks': 'Vesting Benchmarks',
  '/events': 'Events',
}

describe('breadcrumbTrail', () => {
  it('nests country pages under tokenization consulting', () => {
    expect(breadcrumbTrail('/product/tokenization/germany', labels)).toEqual([
      { href: '/product/digital-assets', label: 'Tokenization Consulting' },
      { href: '/product/tokenization/germany', label: 'Tokenization in Germany' },
    ])
  })

  it('keeps known URL ancestors and skips unknown levels', () => {
    expect(breadcrumbTrail('/methodology/rwa/', labels)?.map((c) => c.href)).toEqual(['/methodology', '/methodology/rwa'])
    expect(breadcrumbTrail('/learn/token-vesting-benchmarks', labels)).toHaveLength(1)
  })

  it('leaves the title of a detail page to the caller', () => {
    expect(breadcrumbTrail('/events/token2049', labels)).toEqual([
      { href: '/events', label: 'Events' },
      { href: '/events/token2049', label: null },
    ])
  })

  it.each(['/', '/blog/some-post', '/audits/vvv', '/staging-docs/design-system', '/no-such-page'])('gives %s no crumbs', (path) => {
    expect(breadcrumbTrail(path, labels)).toBeNull()
  })
})
