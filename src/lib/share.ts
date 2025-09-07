export type VizType = 'progress' | 'cube' | 'spiral' | 'weekends'
export type DisplayDensity = 'auto' | 'high' | 'max'

export type AppState = {
  ageYears: number
  expectancyYears: number
  viz: VizType
  density?: DisplayDensity // only used for cube
}

const DEFAULTS: AppState = { ageYears: 30, expectancyYears: 82, viz: 'progress', density: 'auto' }

export function parseNumber(value: string | null, fallback: number) {
  if (value == null) return fallback
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

export function readStateFromURL(
  loc: Location = window.location,
  defaults: AppState = DEFAULTS
): AppState {
  const sp = new URLSearchParams(loc.search)
  const ageYears = parseNumber(sp.get('age'), defaults.ageYears)
  const expectancyYears = parseNumber(sp.get('exp'), defaults.expectancyYears)
  const vizParam = sp.get('viz') as VizType | null
  const allowed: VizType[] = ['progress', 'cube', 'spiral', 'weekends']
  const viz: VizType = allowed.includes((vizParam as VizType) || 'progress')
    ? (vizParam as VizType)
    : 'progress'
  const densityParam = sp.get('density') as DisplayDensity | null
  const density: DisplayDensity =
    densityParam === 'high' || densityParam === 'max' ? densityParam : 'auto'
  return { ageYears, expectancyYears, viz, density }
}

export function buildSearch(state: AppState) {
  const sp = new URLSearchParams()
  sp.set('age', String(state.ageYears))
  sp.set('exp', String(state.expectancyYears))
  sp.set('viz', state.viz)
  if (state.viz === 'cube' && state.density) sp.set('density', state.density)
  const q = sp.toString()
  return q ? `?${q}` : ''
}

export function writeStateToURL(state: AppState, replace = true) {
  if (typeof window === 'undefined' || !window.history) return
  const url = `${window.location.pathname}${buildSearch(state)}${window.location.hash}`
  if (replace) window.history.replaceState({}, '', url)
  else window.history.pushState({}, '', url)
}

export const DEFAULT_STATE = DEFAULTS
