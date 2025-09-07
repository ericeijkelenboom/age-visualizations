import React from 'react'

export type SpiralVizProps = {
  totalDays: number
  livedDays: number
  remainingDays: number
}

// Archimedean spiral: r = a + b * t, with t in turns (years), one turn ≈ one year
export default function SpiralViz({ totalDays, livedDays, remainingDays }: SpiralVizProps) {
  const width = 600
  const height = 600
  const cx = width / 2
  const cy = height / 2

  // Parameters for spacing between turns and dots
  const turns = Math.max(1, totalDays / 365.25)
  const a = 4 // inner radius
  const b = Math.min(20, (Math.min(width, height) / 2 - 20) / turns) // spacing per turn

  // Level of detail: sample dots when counts are large
  const maxDots = 15000
  const step = livedDays > maxDots ? Math.ceil(livedDays / maxDots) : 1

  const livedPoints: string[] = []
  for (let i = 0; i < livedDays; i += step) {
    const tYears = i / 365.25
    const theta = 2 * Math.PI * tYears
    const r = a + b * tYears
    const x = cx + r * Math.cos(theta)
    const y = cy + r * Math.sin(theta)
    livedPoints.push(`${x.toFixed(2)},${y.toFixed(2)}`)
  }

  const ringColor = 'rgba(156,163,175,0.35)'
  const livedColor = 'var(--bar-fill, #3b82f6)'

  const exportPNG = () => {
    // Export by rendering SVG to canvas
    const svg = document.getElementById('spiral-svg') as SVGSVGElement | null
    if (!svg) return
    const xml = new XMLSerializer().serializeToString(svg)
    const svg64 = window.btoa(unescape(encodeURIComponent(xml)))
    const image64 = 'data:image/svg+xml;base64,' + svg64
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle =
        getComputedStyle(document.documentElement).getPropertyValue('--bg') || '#ffffff'
      ctx.fillRect(0, 0, width, height)
      ctx.drawImage(img, 0, 0)
      const a = document.createElement('a')
      a.download = 'spiral.png'
      a.href = canvas.toDataURL('image/png')
      a.click()
    }
    img.src = image64
  }

  return (
    <section aria-label="Spiral of Days" style={{ display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <strong>Spiral of Days</strong>
        <button type="button" onClick={exportPNG}>
          Export PNG
        </button>
      </div>
      <svg
        id="spiral-svg"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* yearly rings */}
        {Array.from({ length: Math.ceil(turns) }, (_, k) => {
          const r = a + b * k
          return (
            <circle key={k} cx={cx} cy={cy} r={r} fill="none" stroke={ringColor} strokeWidth={1} />
          )
        })}
        {/* lived points */}
        <g fill={livedColor} opacity={0.9}>
          {livedPoints.map((p, idx) => {
            const [x, y] = p.split(',').map(Number)
            return <circle key={idx} cx={x} cy={y} r={1.2} />
          })}
        </g>
        {/* summary text */}
        <text x={cx} y={height - 20} textAnchor="middle" fill="#6b7280" fontSize="12">
          {livedDays.toLocaleString()} lived / {totalDays.toLocaleString()} days —{' '}
          {remainingDays.toLocaleString()} remaining
        </text>
      </svg>
    </section>
  )
}
