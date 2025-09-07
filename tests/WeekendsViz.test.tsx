import { render, screen } from '@testing-library/react'
import React from 'react'
import WeekendsViz from '../src/viz/WeekendsViz'

describe('WeekendsViz', () => {
  it('renders label and summary', () => {
    render(<WeekendsViz totalDays={3650} livedDays={1000} remainingDays={2650} />)
    expect(screen.getByText(/Life in Weekends/)).toBeInTheDocument()
    expect(screen.getByText(/weekends/)).toBeInTheDocument()
  })
})
