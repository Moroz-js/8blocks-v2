import { siteConfig } from '@/shared/config/site'

const CALENDLY_URL = /^https:\/\/(?:www\.)?calendly\.com\//i

/** Host of this deployment (8blocks.io, 8blocks.ae, staging.8blocks.io…). */
const SITE_SOURCE = new URL(siteConfig.url).hostname.replace(/^www\./, '')

/**
 * Tags a calendly.com link with the site it was booked from: `utm_source` = this
 * deployment's host, plus the given params (placement in `utm_medium`/`utm_content`,
 * extras like `a1`). Calendly stores the UTM with the booking (event details,
 * exports, webhooks), so one shared event type still tells 8blocks.io from 8blocks.ae.
 *
 * Any other href is returned untouched: UTM on an own-site link would restart the
 * GA4 session and overwrite the visitor's original source.
 */
export function withCalendlyUtm(href: string, params: Record<string, string>): string {
  if (!CALENDLY_URL.test(href)) return href
  const url = new URL(href)
  url.searchParams.set('utm_source', SITE_SOURCE)
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value)
  return url.toString()
}
