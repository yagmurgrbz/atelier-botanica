import { describe, expect, it } from 'vitest'
import { secondsUntilCutoff, splitCountdown } from '../utils/deliveryCountdown'

describe('Aynı gün teslimat sayacı', () => {
  it('hafta içi sabah aynı günün 12:00’sine sayar', () => {
    // Perşembe 09:30 (TR)
    expect(secondsUntilCutoff(new Date('2026-12-24T06:30:00Z'))).toBe(2.5 * 3600)
  })

  it('son saatten sonra ertesi iş gününe sayar', () => {
    // Perşembe 13:00 (TR) → Cuma 12:00
    expect(secondsUntilCutoff(new Date('2026-12-24T10:00:00Z'))).toBe(23 * 3600)
  })

  it('hafta sonunu atlar', () => {
    // Cuma 13:00 (TR) → Pazartesi 12:00
    expect(secondsUntilCutoff(new Date('2026-12-25T10:00:00Z'))).toBe(71 * 3600)
  })

  it('saat, dakika ve saniyeyi iki haneli yazar', () => {
    expect(splitCountdown(3723)).toEqual({ hours: '01', minutes: '02', seconds: '03' })
  })
})
