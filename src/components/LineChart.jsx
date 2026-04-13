// Dependency-free SVG line chart.
// Draws two series (sent + replied) over the same x-axis.

export default function LineChart({ data, width = 560, height = 220 }) {
  const padding = { top: 20, right: 16, bottom: 28, left: 32 }
  const w = width - padding.left - padding.right
  const h = height - padding.top - padding.bottom

  const maxSent = Math.max(...data.map((d) => d.sent))
  const yMax = Math.ceil(maxSent / 50) * 50

  const x = (i) => padding.left + (i * w) / (data.length - 1)
  const y = (v) => padding.top + h - (v / yMax) * h

  const line = (key) =>
    data
      .map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(d[key]).toFixed(1)}`)
      .join(' ')

  const area = `${line('sent')} L${x(data.length - 1).toFixed(1)},${(padding.top + h).toFixed(
    1,
  )} L${x(0).toFixed(1)},${(padding.top + h).toFixed(1)} Z`

  const ticks = 4
  const yTicks = Array.from({ length: ticks + 1 }, (_, i) => (yMax / ticks) * i)

  return (
    <svg className="chart" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      {/* y grid */}
      {yTicks.map((v, i) => (
        <g key={i}>
          <line
            x1={padding.left}
            x2={width - padding.right}
            y1={y(v)}
            y2={y(v)}
            stroke="#ece3d7"
            strokeWidth="1"
          />
          <text
            x={padding.left - 8}
            y={y(v) + 3}
            fontSize="9"
            textAnchor="end"
            fill="#a8a39c"
            fontFamily="JetBrains Mono, monospace"
          >
            {v}
          </text>
        </g>
      ))}

      {/* x labels (every 2) */}
      {data.map((d, i) =>
        i % 2 === 0 ? (
          <text
            key={i}
            x={x(i)}
            y={height - 8}
            fontSize="9"
            textAnchor="middle"
            fill="#a8a39c"
            fontFamily="JetBrains Mono, monospace"
          >
            {d.d}
          </text>
        ) : null,
      )}

      {/* filled area under sent */}
      <path d={area} fill="#d06a57" opacity="0.08" />
      {/* sent */}
      <path d={line('sent')} fill="none" stroke="#d06a57" strokeWidth="1.5" />
      {/* replied */}
      <path d={line('replied')} fill="none" stroke="#333333" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* points for sent */}
      {data.map((d, i) => (
        <circle key={i} cx={x(i)} cy={y(d.sent)} r="2" fill="#d06a57" />
      ))}
    </svg>
  )
}
