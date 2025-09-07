import { describe, it, expect } from 'vitest'
import { DAYS_PER_YEAR, yearsToDays, deriveLifeDays } from '../src/lib/time'

describe('time utils', () => {
  it('converts years to days (ceil)', () => {
    expect(yearsToDays(0)).toBe(0)
    expect(yearsToDays(1)).toBe(Math.ceil(1 * DAYS_PER_YEAR))
    expect(yearsToDays(34.2)).toBe(Math.ceil(34.2 * DAYS_PER_YEAR))
  })

  it('derives totals and clamps livedDays', () => {
    const { totalDays, livedDays, remainingDays, percentLived } = deriveLifeDays(30, 80)
    expect(totalDays).toBe(Math.ceil(80 * DAYS_PER_YEAR))
    expect(livedDays).toBe(Math.ceil(30 * DAYS_PER_YEAR))
    expect(remainingDays).toBe(totalDays - livedDays)
    expect(percentLived).toBeCloseTo(livedDays / totalDays)
  })

  it('clamps when age exceeds expectancy', () => {
    const { totalDays, livedDays, remainingDays } = deriveLifeDays(100, 80)
    expect(livedDays).toBe(totalDays)
    expect(remainingDays).toBe(0)
  })
})
