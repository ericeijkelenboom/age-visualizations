import React from 'react'
import type { VizType, DisplayDensity } from '../lib/share'

export type ControlsProps = {
  ageYears: number
  expectancyYears: number
  viz: VizType
  density?: DisplayDensity
  onChange: (
    next: Partial<{
      ageYears: number
      expectancyYears: number
      viz: VizType
      density: DisplayDensity
    }>
  ) => void
}

export default function Controls({
  ageYears,
  expectancyYears,
  viz,
  density = 'auto',
  onChange,
}: ControlsProps) {
  return (
    <section aria-label="Controls" style={{ display: 'grid', gap: 12, marginBottom: 16 }}>
      <label style={{ display: 'grid', gap: 4 }}>
        <span>Age (years)</span>
        <input
          type="number"
          min={0}
          step={0.1}
          value={Number.isFinite(ageYears) ? ageYears : ''}
          onChange={(e) => onChange({ ageYears: Number(e.target.value) })}
        />
      </label>
      <label style={{ display: 'grid', gap: 4 }}>
        <span>Life Expectancy (years)</span>
        <input
          type="number"
          min={0}
          step={0.1}
          value={Number.isFinite(expectancyYears) ? expectancyYears : ''}
          onChange={(e) => onChange({ expectancyYears: Number(e.target.value) })}
        />
      </label>
      <label style={{ display: 'grid', gap: 4 }}>
        <span>Visualization</span>
        <select value={viz} onChange={(e) => onChange({ viz: e.target.value as VizType })}>
          <option value="progress">Progress Bar</option>
          <option value="cube">3D Cube</option>
          <option value="spiral">Spiral of Days</option>
          <option value="weekends">Life in Weekends</option>
        </select>
      </label>
      {viz === 'cube' && (
        <label style={{ display: 'grid', gap: 4 }}>
          <span>Display density (3D cube)</span>
          <select
            value={density}
            onChange={(e) => onChange({ density: e.target.value as DisplayDensity })}
          >
            <option value="auto">Auto (balanced)</option>
            <option value="high">High (more dots)</option>
            <option value="max">Max (may be slow)</option>
          </select>
        </label>
      )}
    </section>
  )
}
