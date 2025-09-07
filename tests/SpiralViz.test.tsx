import { render, screen } from '@testing-library/react'
import React from 'react'
import SpiralViz from '../src/viz/SpiralViz'

describe('SpiralViz', () => {
  it('renders summary text', () => {
    render(<SpiralViz totalDays={3650} livedDays={1000} remainingDays={2650} />)
    expect(screen.getByText(/lived/)).toBeInTheDocument()
  })
})
