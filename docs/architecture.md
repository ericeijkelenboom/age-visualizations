# Architecture Overview

## Stack

- React + TypeScript + Vite.
- Testing: Vitest + Testing Library.
- 3D: evaluate Three.js for the cube visualization (fallback: CSS 3D or Canvas with LOD).

## Core Modules

- `src/components/Controls`: age/expectancy inputs and visualization selector.
- `src/components/VizContainer`: renders the selected visualization with derived data.
- `src/viz/ProgressBarViz`: 2D progress bar (lived vs. remaining days).
- `src/viz/CubeViz`: 3D dot grid for each day lived (with LOD/subsampling).
- `src/lib/time.ts`: conversions and clamping (years ↔ days, totals, percentages).
- `src/lib/share.ts`: encode/decode state in URL (e.g., `?age=34.2&exp=82&viz=cube`).

## Data Flow

Inputs → derive totals in `time.ts` → pass props to viz component → render.
Use React state and URL sync; avoid global stores until needed.

## Cube Mapping

Let `n = totalDays`. Choose grid size `s = ceil(cuberoot(n))`. For day index `i`:
`x = i % s`, `y = floor(i / s) % s`, `z = floor(i / (s*s))`.
Render a dot for each `i < livedDays`. For performance, group into instanced meshes and apply LOD when `n` is large.

## Accessibility

- ProgressBar: programmatic labels (aria-valuenow/max), text summary.
- Cube: provide textual summary and optional 2D fallback.

## Export

- Progress bar: SVG export via DOM serialization.
- Cube: canvas/WebGL capture to PNG; provide approximate SVG fallback.
