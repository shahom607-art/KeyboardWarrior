import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSettingsStore } from './store/settingsStore'
import { useTypingTest } from './hooks/useTypingTest'
import { applyTheme, themes } from './themes/themes'
import { WordStream } from './components/WordStream'
import { LiveStats } from './components/LiveStats'
import { SettingsBar } from './components/SettingsBar'
import { ResultsScreen } from './components/ResultsScreen'
import { CommandPalette } from './components/CommandPalette'
import { GamificationPanel } from './components/GamificationPanel'
import type { TestConfig, TestMode } from './engine/types'
import { TutorialModal } from './components/TutorialModal'
import { TermsModal } from './components/TermsModal'
import { PrivacyModal } from './components/PrivacyModal'

export default function App() {
  const settings = useSettingsStore()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [showZenInput, setShowZenInput] = useState(false)
  const [zenDraft, setZenDraft] = useState(settings.customText)
  const [tutorialOpen, setTutorialOpen] = useState(false)
  const [showTerms, setShowTerms] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  useEffect(() => {
    const completed = localStorage.getItem('kw-tutorial-completed')
    if (!completed) {
      setTutorialOpen(true)
    }
  }, [])

  // Sync draft with active settings text
  useEffect(() => {
    setZenDraft(settings.customText)
  }, [settings.customText])

  const config: TestConfig = useMemo(
    () => ({
      mode: settings.mode,
      timeDuration: settings.timeDuration,
      wordCount: settings.wordCount,
      punctuation: settings.punctuation,
      numbers: settings.numbers,
      difficulty: settings.difficulty,
      customText: settings.customText,
    }),
    [settings],
  )

  const { state, inputRef, liveWpm, handleInput, handleKeyDown, restart, nextTest, dispatch } =
    useTypingTest(config)

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      if (paletteOpen || tutorialOpen || showTerms || showPrivacy) {
        return
      }

      const target = e.target as HTMLElement
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('.zen-input')
      ) {
        return
      }

      inputRef.current?.focus()
    }

    document.addEventListener('click', handleGlobalClick)
    return () => document.removeEventListener('click', handleGlobalClick)
  }, [paletteOpen, tutorialOpen, showTerms, showPrivacy, inputRef])

  useEffect(() => {
    applyTheme(settings.theme)
  }, [settings.theme])

  // Trigger floating popup notification for 3 seconds when achievements are unlocked
  useEffect(() => {
    if (state.newBadges && state.newBadges.length > 0) {
      const badgeNames = state.newBadges.map((b) => `"${b.name}"`).join(', ')
      setToastMessage(`check ${badgeNames} you recently achieved`)
      
      const id = setTimeout(() => {
        setToastMessage(null)
      }, 3000)
      return () => clearTimeout(id)
    }
  }, [state.newBadges])

  const handleRestart = useCallback(() => {
    if (settings.mode === 'zen' && !settings.customText.trim()) {
      setShowZenInput(true)
      return
    }
    restart()
  }, [restart, settings.mode, settings.customText])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
        return
      }

      if (e.key === 'Tab') {
        e.preventDefault()
        handleRestart()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleRestart])

  const submitZenText = () => {
    settings.setCustomText(zenDraft)
    setShowZenInput(false)
    restart()
  }

  if (state.view === 'progress') {
    return (
      <div className="app min-h-screen bg-[var(--bg)]">
        <GamificationPanel onClose={() => dispatch({ type: 'SET_VIEW', view: 'test' })} />
      </div>
    )
  }

  if (state.view === 'results' && state.result) {
    return (
      <div className="app min-h-screen bg-[var(--bg)]">
        <header className="relative py-6 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest uppercase inline-block logo-shimmer">
            Keyboard Warrior
          </h1>
          <button
            type="button"
            onClick={() => setTutorialOpen(true)}
            className="absolute right-4 top-6 rounded bg-[var(--bg-secondary)] px-3.5 py-1.5 text-sm text-[var(--text)] transition hover:text-[var(--accent)] cursor-pointer font-medium"
          >
            ❔ Help
          </button>
        </header>
        <ResultsScreen
          result={state.result}
          isPersonalBest={state.isPersonalBest}
          xpGained={state.xpGained}
          newBadges={state.newBadges}
          onRestart={handleRestart}
          onNext={nextTest}
          failed={state.engine.status === 'failed'}
          failReason={state.engine.failReason}
        />
        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          mode={settings.mode}
          timeDuration={settings.timeDuration}
          wordCount={settings.wordCount}
          punctuation={settings.punctuation}
          numbers={settings.numbers}
          difficulty={settings.difficulty}
          theme={settings.theme}
          showLiveWpm={settings.showLiveWpm}
          onSetMode={settings.setMode}
          onSetTimeDuration={settings.setTimeDuration}
          onSetWordCount={settings.setWordCount}
          onSetPunctuation={settings.setPunctuation}
          onSetNumbers={settings.setNumbers}
          onSetDifficulty={settings.setDifficulty}
          onSetTheme={(t: string) => { settings.setTheme(t); applyTheme(t) }}
          onSetShowLiveWpm={settings.setShowLiveWpm}
          onRestart={handleRestart}
          onOpenProgress={() => dispatch({ type: 'SET_VIEW', view: 'progress' })}
        />
        <TutorialModal isOpen={tutorialOpen} onClose={() => setTutorialOpen(false)} />
      </div>
    )
  }

  return (
    <div className="app flex min-h-screen flex-col bg-[var(--bg)]">
      <header className="relative py-6 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest uppercase inline-block logo-shimmer">
          Keyboard Warrior
        </h1>
        <button
          type="button"
          onClick={() => setTutorialOpen(true)}
          className="absolute right-4 top-6 rounded bg-[var(--bg-secondary)] px-3.5 py-1.5 text-sm text-[var(--text)] transition hover:text-[var(--accent)] cursor-pointer font-medium"
        >
          ❔ Help
        </button>
      </header>

      <SettingsBar
        mode={settings.mode}
        timeDuration={settings.timeDuration}
        wordCount={settings.wordCount}
        punctuation={settings.punctuation}
        numbers={settings.numbers}
        difficulty={settings.difficulty}
        theme={settings.theme}
        onSetMode={(m: TestMode) => {
          settings.setMode(m)
          setShowZenInput(m === 'zen')
        }}
        onSetTimeDuration={settings.setTimeDuration}
        onSetWordCount={settings.setWordCount}
        onSetPunctuation={settings.setPunctuation}
        onSetNumbers={settings.setNumbers}
        onSetDifficulty={settings.setDifficulty}
        onSetTheme={(t: string) => {
          settings.setTheme(t)
          applyTheme(t)
        }}
        onRestart={handleRestart}
        onOpenProgress={() => dispatch({ type: 'SET_VIEW', view: 'progress' })}
        onOpenHelp={() => setTutorialOpen(true)}
      />

      {settings.showLiveWpm && (
        <div className="mb-4">
          <LiveStats
            wpm={liveWpm}
            timeRemainingMs={state.engine.timeRemainingMs}
          />
        </div>
      )}

      {!settings.showLiveWpm && settings.mode === 'time' && state.engine.timeRemainingMs !== null && (
        <div className="mb-4 text-center font-mono text-2xl text-[var(--text)]">
          {Math.ceil(state.engine.timeRemainingMs / 1000)}
        </div>
      )}

      <main className="flex flex-1 flex-col items-center justify-center pb-16">
        {showZenInput || (settings.mode === 'zen' && !settings.customText.trim()) ? (
          <div className="zen-input mx-auto max-w-xl px-4">
            <p className="mb-2 text-sm text-[var(--text-dim)]">
              Paste your practice text for Zen mode:
            </p>
            <textarea
              className="w-full rounded-lg border border-[var(--bg-secondary)] bg-[var(--surface)] p-3 font-mono text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
              rows={6}
              value={zenDraft}
              onChange={(e) => setZenDraft(e.target.value)}
              placeholder="Code snippets, study notes, anything..."
            />
            <button type="button" onClick={submitZenText} className="btn-primary mt-3">
              Start typing
            </button>
          </div>
        ) : (
          <>
            <WordStream engine={state.engine} />
            <input
              ref={inputRef}
              type="text"
              className="typing-input sr-only"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              onInput={handleInput}
              onKeyDown={handleKeyDown}
              aria-label="Typing input"
            />
            {state.engine.status === 'ready' && (
              <div className="mt-8 flex flex-col items-center gap-2">
                <p className="text-sm text-[var(--text-dim)]">
                  Start typing to begin...
                </p>
                {settings.mode === 'zen' && (
                  <button
                    type="button"
                    onClick={() => {
                      setZenDraft(settings.customText)
                      setShowZenInput(true)
                    }}
                    className="text-xs text-[var(--accent)] hover:underline cursor-pointer font-medium"
                  >
                    ✏️ Edit custom text
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="w-full py-6 mt-auto border-t border-[var(--bg-secondary)]/30 text-center text-xs text-[var(--text-dim)] flex flex-col md:flex-row justify-center items-center gap-4">
        <span>© {new Date().getFullYear()} Keyboard Warrior. All rights reserved.</span>
        <div className="flex gap-4 animate-fade-in">
          <button
            type="button"
            onClick={() => setShowTerms(true)}
            className="hover:text-[var(--accent)] transition cursor-pointer font-medium"
          >
            Terms & Conditions
          </button>
          <span className="opacity-30">|</span>
          <button
            type="button"
            onClick={() => setShowPrivacy(true)}
            className="hover:text-[var(--accent)] transition cursor-pointer font-medium"
          >
            Privacy Policy
          </button>
          <span className="opacity-30">|</span>
          <a
            href="https://github.com/shahom607-art/KeyboardWarrior"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent)] transition cursor-pointer font-medium"
          >
            GitHub
          </a>
          <span className="opacity-30">|</span>
          <span className="hidden md:inline">Press <kbd className="kbd">Esc</kbd> for commands</span>
          <span className="hidden md:inline opacity-30">|</span>
          <span>Theme: <strong className="text-[var(--accent)]">{themes.find(t => t.id === settings.theme)?.name || settings.theme}</strong></span>
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        mode={settings.mode}
        timeDuration={settings.timeDuration}
        wordCount={settings.wordCount}
        punctuation={settings.punctuation}
        numbers={settings.numbers}
        difficulty={settings.difficulty}
        theme={settings.theme}
        showLiveWpm={settings.showLiveWpm}
        onSetMode={(m: TestMode) => {
          settings.setMode(m)
          setShowZenInput(m === 'zen')
        }}
        onSetTimeDuration={settings.setTimeDuration}
        onSetWordCount={settings.setWordCount}
        onSetPunctuation={settings.setPunctuation}
        onSetNumbers={settings.setNumbers}
        onSetDifficulty={settings.setDifficulty}
        onSetTheme={(t: string) => { settings.setTheme(t); applyTheme(t) }}
        onSetShowLiveWpm={settings.setShowLiveWpm}
        onRestart={handleRestart}
        onOpenProgress={() => dispatch({ type: 'SET_VIEW', view: 'progress' })}
      />
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-lg border border-[var(--correct)] bg-[var(--surface)] px-4 py-3 shadow-2xl animate-bounce text-sm text-[var(--text)]">
          <span className="text-xl">🏆</span>
          <div>
            <p className="font-semibold text-[var(--correct)]">Achievement Unlocked!</p>
            <p className="text-xs text-[var(--text-dim)]">{toastMessage}</p>
          </div>
        </div>
      )}
      <TutorialModal isOpen={tutorialOpen} onClose={() => setTutorialOpen(false)} />
      <TermsModal isOpen={showTerms} onClose={() => setShowTerms(false)} />
      <PrivacyModal isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} />
    </div>
  )
}
