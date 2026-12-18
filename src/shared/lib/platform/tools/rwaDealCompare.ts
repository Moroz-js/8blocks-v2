// RWA Deal Compare: pure calculation, ported directly from rwa-deal-compare.calc.mjs.

export interface RwaDealInput {
  /** Amount raised (shown in cost note, not used in payment formulas). */
  amount: number
  /** Cap / total to repay. */
  total: number
  /** Monthly revenue in a normal month. */
  revN: number
  /** Monthly revenue in a weak (stress) month. */
  revS: number
  /** Monthly operating costs without financing payment. */
  costs: number
  /** Fixed monthly loan payment. */
  pay: number
  /** Revenue share percentage (0..100). */
  share: number
}

export interface RwaDealResult {
  fixed: {
    payNormal: number
    payStress: number
    cashNormal: number
    cashStress: number
    months: number | null
    lastPayment: number
  }
  share: {
    payNormal: number
    payStress: number
    cashNormal: number
    cashStress: number
    monthsStress: number | null
    monthsNormal: number | null
    lastPayment: number
  }
}

export const RWA_DEAL_DEFAULTS: RwaDealInput = {
  revN: 85_000,
  revS: 70_000,
  costs: 60_000,
  amount: 200_000,
  total: 240_000,
  pay: 12_000,
  share: 12,
}

/** "200,000" / "12 %" / "" -> number; empty, negative or unreadable -> 0. */
export function parseRwaNumber(raw: unknown): number {
  const s = String(raw ?? '').replace(/[\s,%]/g, '')
  const n = s === '' ? 0 : Number(s)
  return Number.isFinite(n) && n >= 0 ? n : 0
}

// Whole EUR; epsilon keeps 85 000 * 12% at 10 200.
const round = (x: number) => Math.round(x + 1e-9)
const months = (total: number, pay: number) => (pay > 0 && total > 0 ? Math.ceil(total / pay - 1e-9) : null)
const lastPayment = (total: number, pay: number, n: number | null) => (n === null ? 0 : total - (n - 1) * pay)

export function compare(v: RwaDealInput): RwaDealResult {
  const shareN = (v.revN * v.share) / 100
  const shareS = (v.revS * v.share) / 100
  const cash = (rev: number, pay: number) => round(rev - v.costs - pay)
  const mFixed = months(v.total, v.pay)
  const mShareStress = months(v.total, shareS)
  const mShareNormal = months(v.total, shareN)

  return {
    fixed: {
      payNormal: round(v.pay),
      payStress: round(v.pay),
      cashNormal: cash(v.revN, v.pay),
      cashStress: cash(v.revS, v.pay),
      months: mFixed,
      lastPayment: round(lastPayment(v.total, v.pay, mFixed)),
    },
    share: {
      payNormal: round(shareN),
      payStress: round(shareS),
      cashNormal: cash(v.revN, shareN),
      cashStress: cash(v.revS, shareS),
      monthsStress: mShareStress,
      monthsNormal: mShareNormal,
      lastPayment: round(lastPayment(v.total, shareS, mShareStress)),
    },
  }
}
