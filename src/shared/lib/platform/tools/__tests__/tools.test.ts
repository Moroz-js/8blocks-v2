import { describe, expect, it } from 'vitest'
import { cleanNumberInput, groupThousands } from '../numberInput'
import { compare, parseRwaNumber, RWA_DEAL_DEFAULTS } from '../rwaDealCompare'
import { BUYBACK_DEFAULTS, coverage, parseBuybackNumber } from '../buybackCoverage'

describe('rwaDealCompare', () => {
  it('matches default example', () => {
    const r = compare(RWA_DEAL_DEFAULTS)
    expect(r.fixed).toEqual({
      payNormal: 12000,
      payStress: 12000,
      cashNormal: 13000,
      cashStress: -2000,
      months: 20,
      lastPayment: 12000,
    })
    expect(r.share).toEqual({
      payNormal: 10200,
      payStress: 8400,
      cashNormal: 14800,
      cashStress: 1600,
      monthsStress: 29,
      monthsNormal: 24,
      lastPayment: 4800,
    })
  })

  it('handles weak month revenue 60 000', () => {
    const s = compare({ ...RWA_DEAL_DEFAULTS, revS: 60000 })
    expect([s.fixed.cashStress, s.share.cashStress, s.share.monthsStress, s.share.lastPayment]).toEqual([
      -12000, -7200, 34, 2400,
    ])
  })

  it('handles zero payment and zero share', () => {
    const z = compare({ ...RWA_DEAL_DEFAULTS, pay: 0, share: 0 })
    expect([z.fixed.months, z.share.monthsStress, z.share.monthsNormal]).toEqual([null, null, null])
  })

  it('parses formatted inputs', () => {
    expect([
      parseRwaNumber('200,000'),
      parseRwaNumber('12 %'),
      parseRwaNumber(''),
      parseRwaNumber('-5'),
      parseRwaNumber('abc'),
    ]).toEqual([200000, 12, 0, 0, 0])
  })
})

describe('buybackCoverage', () => {
  it('matches default example', () => {
    expect(coverage(BUYBACK_DEFAULTS)).toEqual({
      pressure: 100000,
      budget: 20000,
      coverage: 20,
      needed: 500000,
      full: false,
    })
  })

  it('handles revenue 600 000 (fully covered)', () => {
    expect(coverage({ ...BUYBACK_DEFAULTS, revenue: 600000 })).toEqual({
      pressure: 100000,
      budget: 120000,
      coverage: 120,
      needed: 500000,
      full: true,
    })
  })

  it('handles zero buyback share', () => {
    expect(coverage({ ...BUYBACK_DEFAULTS, share: 0 })).toEqual({
      pressure: 100000,
      budget: 0,
      coverage: 0,
      needed: null,
      full: false,
    })
  })

  it('handles zero unlocking tokens', () => {
    expect(coverage({ ...BUYBACK_DEFAULTS, tokens: 0 }).full).toBe(true)
  })

  it('parses formatted inputs', () => {
    expect([
      parseBuybackNumber('1,000,000'),
      parseBuybackNumber('0.50'),
      parseBuybackNumber('20%'),
      parseBuybackNumber('$100 000'),
      parseBuybackNumber(''),
    ]).toEqual([1000000, 0.5, 20, 100000, 0])
  })
})

describe('numberInput', () => {
  it('groups integer part with spaces and cleans invalid characters', () => {
    expect(groupThousands('200000')).toBe('200 000')
    expect(groupThousands('1000.50')).toBe('1 000.50')
    expect(cleanNumberInput('200,000-abc')).toBe('200000')
    expect(cleanNumberInput('0012.345678', 4)).toBe('12.3456')
    expect(cleanNumberInput('0.5.9', 4)).toBe('0.59')
  })
})
