import { afterEach, describe, expect, it, vi } from 'vitest'

// Dynamic import on purpose: the module derives utm_source from NEXT_PUBLIC_SITE_URL
// at load time, so each case re-imports it under a different env.
async function load(siteUrl: string) {
  vi.resetModules()
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', siteUrl)
  return (await import('../calendly')).withCalendlyUtm
}

afterEach(() => vi.unstubAllEnvs())

describe('withCalendlyUtm', () => {
  it.each([
    ['https://8blocks.io', '8blocks.io'],
    ['https://www.8blocks.ae/', '8blocks.ae'],
    ['http://staging.8blocks.io', 'staging.8blocks.io'],
  ])('tags %s bookings with utm_source=%s', async (siteUrl, source) => {
    const withCalendlyUtm = await load(siteUrl)
    const url = new URL(withCalendlyUtm('https://calendly.com/care-8blocks/intro', { utm_medium: 'contact' }))
    expect(url.searchParams.get('utm_source')).toBe(source)
    expect(url.searchParams.get('utm_medium')).toBe('contact')
  })

  it('keeps existing query params of the Calendly link', async () => {
    const withCalendlyUtm = await load('https://8blocks.ae')
    const url = new URL(
      withCalendlyUtm('https://calendly.com/care-8blocks/intro?primary_color=ad0462&utm_source=old', {
        a1: 'Pillars: Asset 3/5, Capital 2/5.',
      }),
    )
    expect(url.searchParams.get('primary_color')).toBe('ad0462')
    expect(url.searchParams.get('utm_source')).toBe('8blocks.ae')
    expect(url.searchParams.get('a1')).toBe('Pillars: Asset 3/5, Capital 2/5.')
  })

  it.each(['/contact', 'https://8blocks.io/contact', 'mailto:hello@8blocks.io', 'https://notcalendly.com/x'])(
    'leaves non-Calendly href %s untouched',
    async (href) => {
      const withCalendlyUtm = await load('https://8blocks.io')
      expect(withCalendlyUtm(href, { utm_medium: 'x' })).toBe(href)
    },
  )
})
