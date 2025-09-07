import { render, screen } from '@testing-library/react'
import React from 'react'
import ProgressBarViz from '../src/viz/ProgressBarViz'

describe('ProgressBarViz', () => {
  it('shows correct aria values and text', () => {
    render(
      <ProgressBarViz
        totalDays={1000}
        livedDays={250}
        remainingDays={750}
        percentLived={0.25}
        percentRemaining={0.75}
      />
    )
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '1000')
    expect(bar).toHaveAttribute('aria-valuenow', '250')
    expect(screen.getByText(/25%/)).toBeInTheDocument()
  })
})
