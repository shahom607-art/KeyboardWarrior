import { Command } from 'cmdk'
import { themes } from '../themes/themes'
import type { Difficulty, TestMode, TimeDuration, WordCount } from '../engine/types'

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: TestMode
  timeDuration: TimeDuration
  wordCount: WordCount
  punctuation: boolean
  numbers: boolean
  difficulty: Difficulty
  theme: string
  showLiveWpm: boolean
  onSetMode: (m: TestMode) => void
  onSetTimeDuration: (d: TimeDuration) => void
  onSetWordCount: (c: WordCount) => void
  onSetPunctuation: (v: boolean) => void
  onSetNumbers: (v: boolean) => void
  onSetDifficulty: (d: Difficulty) => void
  onSetTheme: (t: string) => void
  onSetShowLiveWpm: (v: boolean) => void
  onRestart: () => void
  onOpenProgress: () => void
}

export function CommandPalette({
  open,
  onOpenChange,
  mode,
  timeDuration,
  wordCount,
  punctuation,
  numbers,
  difficulty,
  theme,
  showLiveWpm,
  onSetMode,
  onSetTimeDuration,
  onSetWordCount,
  onSetPunctuation,
  onSetNumbers,
  onSetDifficulty,
  onSetTheme,
  onSetShowLiveWpm,
  onRestart,
  onOpenProgress,
}: CommandPaletteProps) {
  const run = (fn: () => void) => {
    fn()
    onOpenChange(false)
  }

  if (!open) return null

  return (
    <div className="cmdk-overlay fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-[15vh]">
      <Command
        className="cmdk-panel w-full max-w-lg overflow-hidden rounded-xl border border-[var(--bg-secondary)] bg-[var(--surface)] shadow-2xl"
        label="Command palette"
      >
        <Command.Input
          placeholder="Search commands..."
          className="w-full border-b border-[var(--bg-secondary)] bg-transparent px-4 py-3 text-[var(--text)] outline-none placeholder:text-[var(--text-dim)]"
          autoFocus
        />
        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="px-4 py-6 text-center text-sm text-[var(--text-dim)]">
            No results found.
          </Command.Empty>

          <Command.Group heading="Test mode" className="cmdk-group">
            {([
              { id: 'time', label: 'Time' },
              { id: 'words', label: 'Words' },
              { id: 'quote', label: 'Quote' },
              { id: 'numbers_only', label: 'Numbers Only' },
              { id: 'capital_case', label: 'Capital & Lower' },
              { id: 'code', label: 'Code Snippets' },
              { id: 'gibberish', label: 'Gibberish' },
              { id: 'zen', label: 'Zen (Custom)' }
            ] as { id: TestMode; label: string }[]).map((m) => (
              <Command.Item
                key={m.id}
                onSelect={() => run(() => onSetMode(m.id))}
                className="cmdk-item"
              >
                {m.id === mode ? '✓ ' : ''}Mode: {m.label}
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Time duration" className="cmdk-group">
            {([15, 30, 60, 120] as TimeDuration[]).map((d) => (
              <Command.Item
                key={d}
                onSelect={() => run(() => { onSetMode('time'); onSetTimeDuration(d) })}
                className="cmdk-item"
              >
                {timeDuration === d && mode === 'time' ? '✓ ' : ''}{d} seconds
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Word count" className="cmdk-group">
            {([10, 25, 50, 100] as WordCount[]).map((c) => (
              <Command.Item
                key={c}
                onSelect={() => run(() => { onSetMode('words'); onSetWordCount(c) })}
                className="cmdk-item"
              >
                {wordCount === c && mode === 'words' ? '✓ ' : ''}{c} words
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Options" className="cmdk-group">
            <Command.Item
              onSelect={() => run(() => onSetPunctuation(!punctuation))}
              className="cmdk-item"
            >
              Punctuation: {punctuation ? 'on' : 'off'}
            </Command.Item>
            <Command.Item
              onSelect={() => run(() => onSetNumbers(!numbers))}
              className="cmdk-item"
            >
              Numbers: {numbers ? 'on' : 'off'}
            </Command.Item>
            <Command.Item
              onSelect={() => run(() => onSetShowLiveWpm(!showLiveWpm))}
              className="cmdk-item"
            >
              Live WPM: {showLiveWpm ? 'on' : 'off'}
            </Command.Item>
          </Command.Group>

          <Command.Group heading="Difficulty" className="cmdk-group">
            {(['normal', 'expert', 'master'] as Difficulty[]).map((d) => (
              <Command.Item
                key={d}
                onSelect={() => run(() => onSetDifficulty(d))}
                className="cmdk-item"
              >
                {difficulty === d ? '✓ ' : ''}{d}
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Theme" className="cmdk-group">
            {themes.map((t) => (
              <Command.Item
                key={t.id}
                onSelect={() => run(() => onSetTheme(t.id))}
                className="cmdk-item"
              >
                {theme === t.id ? '✓ ' : ''}{t.name}
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="Actions" className="cmdk-group">
            <Command.Item onSelect={() => run(onRestart)} className="cmdk-item">
              Restart test
            </Command.Item>
            <Command.Item onSelect={() => run(onOpenProgress)} className="cmdk-item">
              Open progress
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  )
}
