import React from 'react'

export type WeekendsVizProps = {
  totalDays: number
  livedDays: number
  remainingDays: number
}

export default function WeekendsViz({ totalDays, livedDays, remainingDays }: WeekendsVizProps) {
  const totalWeekends = Math.floor(totalDays / 7)
  const livedWeekends = Math.floor(livedDays / 7)
  const cols = 52 // weekends per year (approx 52 weeks)
  const rows = Math.ceil(totalWeekends / cols)
  const cell = 10
  const gap = 2
  const width = cols * (cell + gap) + gap
  const height = rows * (cell + gap) + gap + 20

  const rects: React.ReactNode[] = []
  for (let i = 0; i < totalWeekends; i++) {
    const row = Math.floor(i / cols)
    const col = i % cols
    const x = gap + col * (cell + gap)
    const y = gap + row * (cell + gap)
    const lived = i < livedWeekends
    rects.push(
      <rect
        key={i}
        x={x}
        y={y}
        width={cell}
        height={cell}
        rx={2}
        fill={lived ? '#9ca3af' : 'var(--bar-fill, #3b82f6)'}
        opacity={lived ? 0.6 : 0.9}
      />
    )
  }

  return (
    <section aria-label="Life in Weekends" style={{ display: 'grid', gap: 8 }}>
      <strong>Life in Weekends</strong>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {rects}
        <text x={width / 2} y={height - 4} textAnchor="middle" fill="#6b7280" fontSize="12">
          {livedWeekends.toLocaleString()} lived / {totalWeekends.toLocaleString()} weekends —{' '}
          {Math.floor(remainingDays / 7).toLocaleString()} remaining
        </text>
      </svg>
    </section>
  )
}
