import React from 'react'
import Controls from './components/Controls'
import VizContainer from './components/VizContainer'
import {
  DEFAULT_STATE,
  readStateFromURL,
  writeStateToURL,
  type AppState,
  type VizType,
  type DisplayDensity,
} from './lib/share'

export default function App() {
  const [state, setState] = React.useState<AppState>(() =>
    readStateFromURL(window.location, DEFAULT_STATE)
  )

  React.useEffect(() => {
    writeStateToURL(state, true)
  }, [state])

  const onChange = (
    next: Partial<{
      ageYears: number
      expectancyYears: number
      viz: VizType
      density: DisplayDensity
    }>
  ) => {
    setState((s) => ({ ...s, ...next }))
  }

  return (
    <main style={{ padding: 24, display: 'grid', gap: 16 }}>
      <h1>Age Visualizations</h1>
      <Controls
        ageYears={state.ageYears}
        expectancyYears={state.expectancyYears}
        viz={state.viz}
        density={state.density}
        onChange={onChange}
      />
      <VizContainer
        ageYears={state.ageYears}
        expectancyYears={state.expectancyYears}
        viz={state.viz}
        density={state.density}
      />
    </main>
  )
}
