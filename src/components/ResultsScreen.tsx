import type { TestResult } from '../engine/types'
import { WpmChart } from './WpmChart'

interface ResultsScreenProps {
  result: TestResult
  isPersonalBest: boolean
  xpGained: number
  newBadges: { id: string; name: string }[]
  onRestart: () => void
  onNext: () => void
  failed?: boolean
  failReason?: string
}

export function ResultsScreen({
  result,
  isPersonalBest,
  xpGained,
  newBadges,
  onRestart,
  onNext,
  failed,
  failReason,
}: ResultsScreenProps) {
  const durationSec = (result.durationMs / 1000).toFixed(1)

  return (
    <div className="results mx-auto max-w-2xl px-4 py-8">
      {failed && (
        <div className="mb-4 rounded-lg border border-[var(--incorrect)] bg-[var(--surface)] p-4 text-center text-[var(--incorrect)]">
          Test failed — {failReason}
        </div>
      )}

      {isPersonalBest && (
        <div className="mb-4 rounded-lg border border-[var(--caret)] bg-[var(--surface)] p-3 text-center font-semibold text-[var(--caret)]">
          New Personal Best!
        </div>
      )}

      <h2 className="mb-6 text-center text-2xl font-bold text-[var(--text)]">
        {failed ? 'Test Failed' : 'Results'}
      </h2>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="WPM" value={result.wpm.toFixed(2)} highlight />
        <Stat label="Raw WPM" value={result.rawWpm.toFixed(2)} />
        <Stat label="Accuracy" value={`${result.accuracy.toFixed(2)}%`} />
        <Stat label="Consistency" value={`${result.consistency}%`} />
      </div>

      <div className="mb-6 rounded-lg bg-[var(--surface)] p-4 text-sm text-[var(--text-dim)]">
        <p>
          {result.modeLabel} · {durationSec}s · {result.difficulty}
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <span>Correct: {result.correctChars}</span>
          <span>Incorrect: {result.incorrectChars}</span>
          <span>Extra: {result.extraChars}</span>
          <span>Missed: {result.missedChars}</span>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="mb-2 text-sm font-medium text-[var(--text-dim)]">WPM over time</h3>
        <WpmChart data={result.wpmOverTime} />
      </div>

      {xpGained > 0 && (
        <p className="mb-4 text-center text-[var(--accent)]">+{xpGained} XP</p>
      )}

      {newBadges.length > 0 && (
        <div className="mb-4 text-center">
          {newBadges.map((b) => (
            <span
              key={b.id}
              className="mr-2 inline-block rounded-full bg-[var(--accent)] px-3 py-1 text-xs text-[var(--bg)]"
            >
              Badge unlocked: {b.name}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-center gap-4">
        <button type="button" onClick={onRestart} className="btn-primary">
          Restart <kbd className="kbd">Tab</kbd>
        </button>
        <button type="button" onClick={onNext} className="btn-secondary">
          Next test
        </button>
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div className="rounded-lg bg-[var(--surface)] p-4 text-center">
      <div className="text-xs uppercase tracking-wide text-[var(--text-dim)]">{label}</div>
      <div
        className={`mt-1 text-2xl font-bold ${highlight ? 'text-[var(--correct)]' : 'text-[var(--text)]'}`}
      >
        {value}
      </div>
    </div>
  )
}
