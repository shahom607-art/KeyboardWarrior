import { useProgressStore, ALL_BADGES } from '../store/progressStore'
import { KeyboardHeatmap } from './KeyboardHeatmap'

export function GamificationPanel({ onClose }: { onClose: () => void }) {
  const { totalXP, level, streak, testsCompleted, badges: storedBadges } = useProgressStore()

  // Merge stored badges with ALL_BADGES so all 38 are always visible in the UI
  const unlockedMap = new Map(
    storedBadges.filter((b) => b.unlockedAt).map((b) => [b.id, b.unlockedAt])
  )
  const badges = ALL_BADGES.map((b) => ({
    ...b,
    unlockedAt: unlockedMap.get(b.id),
  }))

  const xpForNext = level * level * 100
  const xpForCurrent = (level - 1) * (level - 1) * 100
  const progress = ((totalXP - xpForCurrent) / (xpForNext - xpForCurrent)) * 100

  return (
    <div className="progress-panel mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[var(--text)]">Progress</h2>
        <button type="button" onClick={onClose} className="btn-secondary text-sm">
          Back to test
        </button>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-lg bg-[var(--surface)] p-4 text-center">
          <div className="text-xs text-[var(--text-dim)]">Level</div>
          <div className="text-3xl font-bold text-[var(--accent)]">{level}</div>
        </div>
        <div className="rounded-lg bg-[var(--surface)] p-4 text-center">
          <div className="text-xs text-[var(--text-dim)]">Total XP</div>
          <div className="text-3xl font-bold text-[var(--text)]">{totalXP}</div>
        </div>
        <div className="rounded-lg bg-[var(--surface)] p-4 text-center">
          <div className="text-xs text-[var(--text-dim)]">Streak</div>
          <div className="text-3xl font-bold text-[var(--caret)]">{streak} days</div>
        </div>
        <div className="rounded-lg bg-[var(--surface)] p-4 text-center">
          <div className="text-xs text-[var(--text-dim)]">Tests</div>
          <div className="text-3xl font-bold text-[var(--text)]">{testsCompleted}</div>
        </div>
      </div>

      <div className="mb-6">
        <div className="mb-1 flex justify-between text-xs text-[var(--text-dim)]">
          <span>Level {level}</span>
          <span>{totalXP} / {xpForNext} XP</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-secondary)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all"
            style={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="mb-3 text-sm font-medium text-[var(--text-dim)]">
          Keyboard heatmap — keys you mistype most
        </h3>
        <KeyboardHeatmap />
      </div>

      <div className="mb-8">
        <h3 className="mb-3 text-sm font-medium text-[var(--text-dim)]">Achievements</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`relative group rounded-lg p-3 text-center text-xs ${
                b.unlockedAt
                  ? 'bg-[var(--accent)]/20 text-[var(--text)] border border-[var(--correct)]/30'
                  : 'bg-[var(--surface)] text-[var(--text-dim)] opacity-50'
              }`}
            >
              <div className="font-semibold flex items-center justify-center gap-1">
                {b.name}
                {b.unlockedAt && (
                  <span className="text-[var(--correct)] text-xs font-bold">✓</span>
                )}
              </div>
              
              {/* Custom CSS Hover Tooltip */}
              <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-48 -translate-x-1/2 rounded bg-black/90 p-2 text-center text-[11px] leading-normal text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 shadow-xl border border-white/10">
                {b.description}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black/90" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
