// Buyback Coverage: pure calculation, ported directly from buyback-coverage.calc.mjs.

export interface BuybackInput {
  /** Tokens unlocking. */
  tokens: number
  /** Expected token price in USD. */
  price: number
  /** Share of unlocked tokens sold, % (capped at 100). */
  sold: number
  /** Monthly protocol revenue in USD. */
  revenue: number
  /** Share of revenue spent on buybacks, % (capped at 100). */
  share: number
}

export interface BuybackResult {
  /** Potential sell pressure, USD. */
  pressure: number
  /** Monthly buyback budget, USD. */
  budget: number
  /** Percent of expected selling covered. */
  coverage: number
  /** Monthly revenue needed for 100% coverage, or null when share is 0. */
  needed: number | null
  /** True when coverage >= 100%. */
  full: boolean
}

export const BUYBACK_DEFAULTS: BuybackInput = {
  tokens: 1_000_000,
  price: 0.5,
  sold: 20,
  revenue: 100_000,
  share: 20,
}

/** "1,000,000" / "0.50" / "20%" / "$100 000" -> number; empty, negative or unreadable -> 0. */
export function parseBuybackNumber(raw: unknown): number {
  const n = parseFloat(String(raw ?? '').replace(/[^0-9.]/g, ''))
  return Number.isFinite(n) && n > 0 ? n : 0
}

export function coverage(s: BuybackInput): BuybackResult {
  const pressure = (s.tokens * s.price * Math.min(s.sold, 100)) / 100
  const budget = (s.revenue * Math.min(s.share, 100)) / 100
  const pct = pressure > 0 ? (budget / pressure) * 100 : 100
  const needed = s.share > 0 ? pressure / (Math.min(s.share, 100) / 100) : null
  return { pressure, budget, coverage: pct, needed, full: pct >= 100 }
}
