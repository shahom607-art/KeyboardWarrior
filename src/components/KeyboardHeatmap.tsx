import { useMemo } from 'react'
import { useProgressStore } from '../store/progressStore'

const ROWS = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
]

export function KeyboardHeatmap() {
  const mistypeCounts = useProgressStore((s) => s.mistypeCounts)

  const maxCount = useMemo(
    () => Math.max(1, ...Object.values(mistypeCounts)),
    [mistypeCounts],
  )

  function intensity(key: string): number {
    const count = mistypeCounts[key.toLowerCase()] ?? mistypeCounts[key] ?? 0
    return count / maxCount
  }

  function keyStyle(key: string): React.CSSProperties {
    const t = intensity(key)
    if (t === 0) {
      return { 
        background: 'var(--bg-secondary)', 
        color: 'var(--text-dim)' 
      }
    }
    const mixPercent = Math.round(t * 100)
    return { 
      background: `color-mix(in srgb, var(--incorrect) ${mixPercent}%, var(--bg-secondary))`, 
      color: t > 0.45 ? 'var(--bg)' : 'var(--text)',
      fontWeight: 'bold'
    }
  }

  const hasData = Object.keys(mistypeCounts).length > 0

  if (!hasData) {
    return (
      <p className="text-center text-sm text-[var(--text-dim)]">
        Complete tests to build your heatmap
      </p>
    )
  }

  return (
    <div className="keyboard-heatmap flex flex-col items-center gap-1">
      {ROWS.map((row, ri) => (
        <div key={ri} className="flex gap-1">
          {row.map((key) => (
            <div
              key={key}
              className="flex h-9 w-9 items-center justify-center rounded text-xs font-mono"
              style={keyStyle(key)}
              title={`${key}: ${mistypeCounts[key] ?? 0} mistypes`}
            >
              {key}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
