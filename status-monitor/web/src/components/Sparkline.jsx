import { useMemo, useRef, useState } from 'react'

const WIDTH = 600
const HEIGHT = 100
const PAD = 12

export default function Sparkline({ points }) {
  const svgRef = useRef(null)
  const [hoverIndex, setHoverIndex] = useState(null)

  const { path, coords, maxY } = useMemo(() => {
    if (!points.length) return { path: '', coords: [], maxY: 0 }

    const maxY = Math.max(...points.map((p) => p.y), 1)
    const stepX = points.length > 1 ? (WIDTH - PAD * 2) / (points.length - 1) : 0

    const coords = points.map((p, i) => ({
      x: PAD + i * stepX,
      y: HEIGHT - PAD - (p.y / maxY) * (HEIGHT - PAD * 2),
      ...p,
    }))

    const path = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ')
    return { path, coords, maxY }
  }, [points])

  if (!points.length) {
    return <p className="text-sm text-ink/40 font-mono">No checks recorded yet.</p>
  }

  function handleMove(e) {
    const rect = svgRef.current.getBoundingClientRect()
    const relX = ((e.clientX - rect.left) / rect.width) * WIDTH
    let nearest = 0
    let nearestDist = Infinity
    coords.forEach((c, i) => {
      const d = Math.abs(c.x - relX)
      if (d < nearestDist) {
        nearestDist = d
        nearest = i
      }
    })
    setHoverIndex(nearest)
  }

  const hovered = hoverIndex !== null ? coords[hoverIndex] : null

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full h-24"
        onMouseMove={handleMove}
        onMouseLeave={() => setHoverIndex(null)}
        role="img"
        aria-label="Response time over recent checks"
      >
        <line x1={PAD} y1={HEIGHT - PAD} x2={WIDTH - PAD} y2={HEIGHT - PAD} stroke="#1c1a17" strokeOpacity="0.1" />
        <path d={path} fill="none" stroke="#8a3324" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {hovered && (
          <>
            <line x1={hovered.x} y1={PAD} x2={hovered.x} y2={HEIGHT - PAD} stroke="#1c1a17" strokeOpacity="0.25" />
            <circle cx={hovered.x} cy={hovered.y} r="4" fill="#8a3324" stroke="#f3ede2" strokeWidth="2" />
          </>
        )}
      </svg>

      {hovered && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full bg-ink text-paper text-xs font-mono px-2 py-1 whitespace-nowrap"
          style={{ left: `${(hovered.x / WIDTH) * 100}%`, top: `${(hovered.y / HEIGHT) * 100 - 4}%` }}
        >
          {hovered.y}ms · {new Date(hovered.checked_at).toLocaleTimeString()}
        </div>
      )}

      <p className="mt-1 font-mono text-[11px] text-ink/40">Response time (ms), max {maxY}ms — last {points.length} checks</p>
    </div>
  )
}
