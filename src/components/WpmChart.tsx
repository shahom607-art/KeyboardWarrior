import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { TestResult } from '../engine/types'

interface WpmChartProps {
  data: TestResult['wpmOverTime']
}

export function WpmChart({ data }: WpmChartProps) {
  if (data.length === 0) {
    return (
      <p className="text-center text-sm text-[var(--text-dim)]">
        Test too short for chart data
      </p>
    )
  }

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <XAxis
            dataKey="second"
            stroke="var(--text-dim)"
            tick={{ fill: 'var(--text-dim)', fontSize: 12 }}
            label={{ value: 'seconds', position: 'insideBottom', offset: -2, fill: 'var(--text-dim)' }}
          />
          <YAxis
            stroke="var(--text-dim)"
            tick={{ fill: 'var(--text-dim)', fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--surface)',
              border: '1px solid var(--bg-secondary)',
              borderRadius: 8,
              color: 'var(--text)',
            }}
          />
          <Line
            type="monotone"
            dataKey="wpm"
            stroke="var(--correct)"
            strokeWidth={2}
            dot={false}
            name="WPM"
          />
          <Line
            type="monotone"
            dataKey="rawWpm"
            stroke="var(--accent)"
            strokeWidth={1}
            dot={false}
            strokeDasharray="4 4"
            name="Raw WPM"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
