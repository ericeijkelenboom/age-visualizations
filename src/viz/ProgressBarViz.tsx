import React from 'react'

export type ProgressBarVizProps = {
  totalDays: number
  livedDays: number
  remainingDays: number
  percentLived: number
  percentRemaining: number
}

export default function ProgressBarViz({
  totalDays,
  livedDays,
  remainingDays,
  percentLived,
}: ProgressBarVizProps) {
  const pct = Math.round(percentLived * 100)
  const svgRef = React.useRef<SVGSVGElement | null>(null)

  const exportSVG = () => {
    const svg = svgRef.current
    if (!svg) return
    const serializer = new XMLSerializer()
    const source = serializer.serializeToString(svg)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'progress.svg'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section aria-label="Life progress" style={{ display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <strong>Progress Bar</strong>
        <button type="button" onClick={exportSVG}>
          Export SVG
        </button>
      </div>
      <svg
        ref={svgRef}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={totalDays}
        aria-valuenow={livedDays}
        aria-label="Days lived"
        viewBox="0 0 100 10"
        style={{ width: '100%', height: 20 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="0" y="0" width="100" height="10" rx="3" fill="var(--bar-bg, #e5e7eb)" />
        <rect
          x="0"
          y="0"
          width={Math.max(0, Math.min(100, pct))}
          height="10"
          rx="3"
          fill="var(--bar-fill, #3b82f6)"
        />
      </svg>
      <p>
        <strong>{pct}%</strong> lived — {livedDays.toLocaleString()} / {totalDays.toLocaleString()}{' '}
        days ({remainingDays.toLocaleString()} remaining)
      </p>
    </section>
  )
}
