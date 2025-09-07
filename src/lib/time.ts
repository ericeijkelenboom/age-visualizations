export const DAYS_PER_YEAR = 365.25

export function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max)
}

export function yearsToDays(years: number) {
  if (!Number.isFinite(years) || years < 0) return 0
  return Math.ceil(years * DAYS_PER_YEAR)
}

export function deriveLifeDays(ageYears: number, expectancyYears: number) {
  const totalDays = Math.max(0, yearsToDays(expectancyYears))
  const livedUnclamped = yearsToDays(ageYears)
  const livedDays = clamp(livedUnclamped, 0, totalDays)
  const remainingDays = Math.max(0, totalDays - livedDays)
  const percentLived = totalDays > 0 ? livedDays / totalDays : 0
  return {
    totalDays,
    livedDays,
    remainingDays,
    percentLived,
    percentRemaining: 1 - percentLived,
  }
}
