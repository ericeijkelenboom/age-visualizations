# Product Requirements — Age vs. Life Left

## Summary

Interactive visualizations that show how far someone is through their life (by days) and how many days remain, given current age (years) and expected life expectancy (years). Users can switch between visualization types and see results update instantly.

## Users & Use Cases

- Individuals: a clear, motivating view of time lived vs. remaining.
- Writers/educators: embed visuals to illustrate concepts about time.

## Inputs & Data Model

- ageYears: number (e.g., 34.2)
- expectancyYears: number (e.g., 82)
- Derived (using 365.25 days/year):
  - totalDays = ceil(expectancyYears × 365.25)
  - livedDays = clamp(0, ceil(ageYears × 365.25), totalDays)
  - remainingDays = totalDays − livedDays

## Visualizations (MVP)

- Progress Bar (2D): single bar with lived vs. remaining segments; exact counts/percentages; accessible labels.
- Cube of Days (3D): dot per day in a 3D grid; lived days rendered first; supports subsampling/level-of-detail for performance.
- Selector: dropdown to switch visualization; both react to input changes.

## Interactions

- Inputs: number fields or slider for age and expectancy; updates are immediate (debounced).
- Accessibility: keyboard operable controls; ARIA labels; color-contrast AA; non-visual summaries.
- Export: PNG/SVG export (progress bar first; cube later) and copyable share URL (querystring encodes inputs and viz type).

## Non‑Functional

- Performance: <16ms average frame for interactions; initial render <150ms with up to 120k dots (≈ 328 years) via LOD.
- Reliability: input validation with helpful messages; safe clamping.
- Test coverage: ≥80% on core math and rendering helpers.

## Metrics

- Time-to-first-render, FPS during interactions, export success rate, a11y checks passing.

## Milestones

- M1: Inputs + Progress Bar + share URL + tests.
- M2: 3D Cube (LOD) + export + a11y polish.
- M3: Theming + docs + embeddable component API.
