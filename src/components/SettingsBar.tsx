import type { TestMode, TimeDuration, WordCount, Difficulty } from '../engine/types'
import { themes } from '../themes/themes'

interface SettingsBarProps {
  mode: TestMode
  timeDuration: TimeDuration
  wordCount: WordCount
  punctuation: boolean
  numbers: boolean
  difficulty: Difficulty
  theme: string
  onSetMode: (m: TestMode) => void
  onSetTimeDuration: (d: TimeDuration) => void
  onSetWordCount: (c: WordCount) => void
  onSetPunctuation: (v: boolean) => void
  onSetNumbers: (v: boolean) => void
  onSetDifficulty: (d: Difficulty) => void
  onSetTheme: (t: string) => void
  onRestart: () => void
  onOpenProgress: () => void
  onOpenHelp: () => void
}

export function SettingsBar({
  mode,
  timeDuration,
  wordCount,
  punctuation,
  numbers,
  difficulty,
  theme,
  onSetMode,
  onSetTimeDuration,
  onSetWordCount,
  onSetPunctuation,
  onSetNumbers,
  onSetDifficulty,
  onSetTheme,
  onRestart,
  onOpenProgress,
  onOpenHelp,
}: SettingsBarProps) {
  return (
    <div className="mx-auto my-4 flex max-w-5xl flex-wrap items-center justify-center gap-3 rounded-xl bg-[var(--surface)] p-2.5 shadow-lg border border-[var(--bg-secondary)]/30 text-xs md:text-sm font-sans select-none">
      
      {/* 1. Mode Selectors */}
      <div className="flex flex-wrap items-center gap-1">
        {([
          { id: 'time', label: '🕒 time' },
          { id: 'words', label: '🔤 words' },
          { id: 'quote', label: '💬 quote' },
          { id: 'numbers_only', label: '🔢 numbers' },
          { id: 'capital_case', label: '🔠 caps' },
          { id: 'code', label: '💻 code' },
          { id: 'gibberish', label: '👶 gibberish' },
          { id: 'zen', label: '🧘 zen' },
        ] as { id: TestMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onSetMode(m.id)}
            className={`cursor-pointer rounded px-2.5 py-1 font-medium transition hover:bg-[var(--bg-secondary)] ${
              mode === m.id
                ? 'bg-[var(--bg-secondary)] text-[var(--accent)]'
                : 'text-[var(--text-dim)] hover:text-[var(--text)]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="hidden sm:block h-4 w-px bg-[var(--bg-secondary)]/60" />

      {/* 2. Mode Sub-options (durations / words / descriptive text) */}
      <div className="flex items-center gap-1 min-h-[28px]">
        {mode === 'time' && (
          <>
            {([15, 30, 60, 120] as TimeDuration[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => onSetTimeDuration(d)}
                className={`cursor-pointer rounded px-2 py-0.5 font-mono text-xs transition hover:bg-[var(--bg-secondary)] ${
                  timeDuration === d
                    ? 'text-[var(--caret)] font-bold bg-[var(--bg-secondary)]/40'
                    : 'text-[var(--text-dim)] hover:text-[var(--text)]'
                }`}
              >
                {d}s
              </button>
            ))}
          </>
        )}

        {mode === 'words' && (
          <>
            {([10, 25, 50, 100] as WordCount[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => onSetWordCount(c)}
                className={`cursor-pointer rounded px-2 py-0.5 font-mono text-xs transition hover:bg-[var(--bg-secondary)] ${
                  wordCount === c
                    ? 'text-[var(--caret)] font-bold bg-[var(--bg-secondary)]/40'
                    : 'text-[var(--text-dim)] hover:text-[var(--text)]'
                }`}
              >
                {c}
              </button>
            ))}
          </>
        )}

        {mode === 'quote' && <span className="text-[var(--text-dim)] italic px-2 text-xs">quotes mode</span>}
        {mode === 'numbers_only' && <span className="text-[var(--text-dim)] italic px-2 text-xs">numbers row</span>}
        {mode === 'capital_case' && <span className="text-[var(--text-dim)] italic px-2 text-xs">Shift key practice</span>}
        {mode === 'code' && <span className="text-[var(--text-dim)] italic px-2 text-xs">syntax mode</span>}
        {mode === 'gibberish' && <span className="text-[var(--text-dim)] italic px-2 text-xs">gibberish practice</span>}
        {mode === 'zen' && <span className="text-[var(--text-dim)] italic px-2 text-xs">zen typing</span>}
      </div>

      <div className="hidden sm:block h-4 w-px bg-[var(--bg-secondary)]/60" />

      {/* 3. Toggles for punctuation/numbers (active for time/words modes) */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onSetPunctuation(!punctuation)}
          className={`cursor-pointer rounded px-2.5 py-1 text-xs transition ${
            punctuation
              ? 'text-[var(--accent)] font-medium bg-[var(--bg-secondary)]/40'
              : 'text-[var(--text-dim)] hover:text-[var(--text)]'
          }`}
          title="Toggle punctuation"
        >
          {punctuation ? '✓' : ''} punct
        </button>
        <button
          type="button"
          onClick={() => onSetNumbers(!numbers)}
          className={`cursor-pointer rounded px-2.5 py-1 text-xs transition ${
            numbers
              ? 'text-[var(--accent)] font-medium bg-[var(--bg-secondary)]/40'
              : 'text-[var(--text-dim)] hover:text-[var(--text)]'
          }`}
          title="Toggle numbers"
        >
          {numbers ? '✓' : ''} nums
        </button>
      </div>

      <div className="hidden sm:block h-4 w-px bg-[var(--bg-secondary)]/60" />

      {/* 4. Difficulty Selector */}
      <div className="flex items-center gap-1">
        {(['normal', 'expert', 'master'] as Difficulty[]).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => onSetDifficulty(d)}
            className={`cursor-pointer rounded px-2 py-0.5 text-xs transition hover:bg-[var(--bg-secondary)] ${
              difficulty === d
                ? 'text-[var(--correct)] font-semibold bg-[var(--bg-secondary)]/40'
                : 'text-[var(--text-dim)] hover:text-[var(--text)]'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="hidden sm:block h-4 w-px bg-[var(--bg-secondary)]/60" />

      {/* 5. Theme Selector */}
      <div className="flex items-center gap-1.5 px-2">
        <span className="text-xs uppercase tracking-wider text-[var(--text-dim)]">Theme:</span>
        <select
          value={theme}
          onChange={(e) => onSetTheme(e.target.value)}
          className="cursor-pointer bg-transparent text-[var(--accent)] font-semibold border-none outline-none focus:ring-1 focus:ring-[var(--accent)] rounded px-1.5 py-0.5 text-xs"
        >
          {themes.map((t) => (
            <option key={t.id} value={t.id} className="bg-[var(--surface)] text-[var(--text)]">
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <div className="hidden sm:block h-4 w-px bg-[var(--bg-secondary)]/60" />

      {/* 6. Quick Action Navigation */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onOpenProgress}
          className="cursor-pointer rounded p-1 text-[var(--text-dim)] hover:text-[var(--accent)] hover:bg-[var(--bg-secondary)]/30 transition"
          title="Open progress stats"
        >
          📊 Stats
        </button>
        <button
          type="button"
          onClick={onOpenHelp}
          className="cursor-pointer rounded p-1 text-[var(--text-dim)] hover:text-[var(--accent)] hover:bg-[var(--bg-secondary)]/30 transition"
          title="How to play"
        >
          ❔ Help
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="cursor-pointer rounded p-1 text-[var(--text-dim)] hover:text-[var(--accent)] hover:bg-[var(--bg-secondary)]/30 transition font-medium flex items-center gap-1"
          title="Restart typing test"
        >
          🔄 Restart <kbd className="kbd text-[10px]">Tab</kbd>
        </button>
      </div>

    </div>
  )
}
