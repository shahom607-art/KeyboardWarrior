import React, { useState, useEffect, useRef } from 'react'

interface TutorialModalProps {
  isOpen: boolean
  onClose: () => void
}

export function TutorialModal({ isOpen, onClose }: TutorialModalProps) {
  const [step, setStep] = useState(1)
  const [tryOutInput, setTryOutInput] = useState('')
  const tryOutInputRef = useRef<HTMLInputElement>(null)

  const tryOutTarget = 'keyboard warrior'
  const isTryOutCompleted = tryOutInput === tryOutTarget

  // Reset try out when step changes
  useEffect(() => {
    if (step === 6) {
      setTryOutInput('')
      setTimeout(() => {
        tryOutInputRef.current?.focus()
      }, 100)
    }
  }, [step])

  if (!isOpen) return null

  const handleNext = () => {
    if (step < 6) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSkip = () => {
    localStorage.setItem('kw-tutorial-completed', 'true')
    onClose()
  }

  const handleTryOutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    // Only allow typing matching characters up to length or handle backspace
    if (val.length <= tryOutTarget.length) {
      setTryOutInput(val)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm transition-opacity duration-300">
      <div className="relative w-full max-w-xl rounded-2xl border border-[var(--bg-secondary)] bg-[var(--surface)] p-6 shadow-2xl md:p-8">

        {/* Skip button (top-right) */}
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 text-sm font-semibold uppercase tracking-wider text-[var(--text-dim)] transition hover:text-[var(--accent)] cursor-pointer"
        >
          Skip
        </button>

        {/* Header Step Counter */}
        <div className="mb-4 text-sm font-mono text-[var(--accent)] uppercase tracking-widest">
          Step {step} of 6
        </div>

        {/* Step Content */}
        <div className="min-h-[280px]">
          {step === 1 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--text)]">
                Welcome to Keyboard Warrior ⚔️
              </h2>
              <p className="text-base leading-relaxed text-[var(--text)] opacity-90">
                Become a typing grandmaster with a tool designed for absolute performance, precision training, and aesthetic customization.
              </p>
              <div className="mt-4 rounded-lg bg-[var(--bg)] p-4 border border-[var(--bg-secondary)] text-sm text-[var(--text-dim)]">
                <span className="font-semibold text-[var(--text)]">⚡ Fast Page Loads:</span> Built with React 19 + Vite 8 + Rolldown for raw speed.
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-bold text-[var(--text)]">
                Flexible Practice Modes
              </h2>
              <p className="text-sm text-[var(--text-dim)]">Choose the best way you want to train:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-1 max-h-[220px] overflow-y-auto pr-1">
                <div className="rounded-lg bg-[var(--bg)] p-2 border border-[var(--bg-secondary)] text-left">
                  <div className="text-sm font-semibold text-[var(--accent)]">🕒 Time</div>
                  <div className="text-[11px] text-[var(--text-dim)] mt-0.5">Race against 15s, 30s, or 60s.</div>
                </div>
                <div className="rounded-lg bg-[var(--bg)] p-2 border border-[var(--bg-secondary)] text-left">
                  <div className="text-sm font-semibold text-[var(--accent)]">🔤 Words</div>
                  <div className="text-[11px] text-[var(--text-dim)] mt-0.5">Type 25, 50, or 100 words.</div>
                </div>
                <div className="rounded-lg bg-[var(--bg)] p-2 border border-[var(--bg-secondary)] text-left">
                  <div className="text-sm font-semibold text-[var(--accent)]">💬 Quote</div>
                  <div className="text-[11px] text-[var(--text-dim)] mt-0.5">Type real-world sentences & authors.</div>
                </div>
                <div className="rounded-lg bg-[var(--bg)] p-2 border border-[var(--bg-secondary)] text-left">
                  <div className="text-sm font-semibold text-[var(--accent)]">🔢 Numbers</div>
                  <div className="text-[11px] text-[var(--text-dim)] mt-0.5">Practice digit row groupings.</div>
                </div>
                <div className="rounded-lg bg-[var(--bg)] p-2 border border-[var(--bg-secondary)] text-left">
                  <div className="text-sm font-semibold text-[var(--accent)]">🔠 Case Switch</div>
                  <div className="text-[11px] text-[var(--text-dim)] mt-0.5">Alternate uppercase & lowercase.</div>
                </div>
                <div className="rounded-lg bg-[var(--bg)] p-2 border border-[var(--bg-secondary)] text-left">
                  <div className="text-sm font-semibold text-[var(--accent)]">💻 Coding</div>
                  <div className="text-[11px] text-[var(--text-dim)] mt-0.5">Type C, C++, Java, JS, Py, SQL.</div>
                </div>
                <div className="col-span-2 md:col-span-3 rounded-lg bg-[var(--bg)] p-2 border border-[var(--bg-secondary)] text-center">
                  <div className="text-xs font-semibold text-[var(--accent)]">🧘 Zen Mode</div>
                  <div className="text-[11px] text-[var(--text-dim)] mt-0.5">Practice with your own custom pasted text.</div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-bold text-[var(--text)]">
                Command Palette & Themes
              </h2>
              <p className="text-base text-[var(--text)] opacity-90">
                Tailor your training space without ever taking your hands off the keyboard.
              </p>
              <div className="mt-2 rounded-lg bg-[var(--bg)] p-4 border border-[var(--bg-secondary)] space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[var(--text)]">Open Command Palette:</span>
                  <span className="rounded bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[var(--caret)] border border-[var(--bg-secondary)] text-xs">Esc</span>
                </div>
                <div className="text-sm text-[var(--text-dim)] leading-normal">
                  Customize themes like <strong className="text-[var(--accent)]">Dracula</strong>, <strong className="text-[var(--accent)]">Nord</strong>, <strong className="text-[var(--accent)]">Gruvbox</strong>, or <strong className="text-[var(--accent)]">Rosé Pine</strong>, configure your modes, and toggle live metrics instantly.
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-bold text-[var(--text)]">
                Mistakes & Difficulty Modes
              </h2>
              <p className="text-base text-[var(--text)] opacity-90">
                You are allowed to backspace and correct typos at any point. But how strict do you want to be?
              </p>
              <div className="mt-1 space-y-2">
                <div className="rounded-md bg-[var(--bg)] px-3 py-2 border-l-2 border-[var(--accent)] text-sm">
                  <strong className="text-[var(--text)]">Normal:</strong> Fix mistakes with <span className="text-[var(--caret)] font-mono">Backspace</span> anytime.
                </div>
                <div className="rounded-md bg-[var(--bg)] px-3 py-2 border-l-2 border-yellow-500 text-sm">
                  <strong className="text-[var(--text)]">Expert:</strong> You cannot submit a word (press Space) if it still has active errors.
                </div>
                <div className="rounded-md bg-[var(--bg)] px-3 py-2 border-l-2 border-red-500 text-sm">
                  <strong className="text-[var(--text)]">Master:</strong> The test ends in instant failure if you press a single wrong key!
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-bold text-[var(--text)]">
                Progress & Keyboard Heatmap 📊
              </h2>
              <p className="text-base text-[var(--text)] opacity-90">
                Visualizing your weaknesses is key to deliberately improving your typing speed and accuracy.
              </p>
              <div className="mt-2 rounded-lg bg-[var(--bg)] p-4 border border-[var(--bg-secondary)] space-y-3">
                <div className="text-sm text-[var(--text-dim)] leading-normal space-y-2">
                  <p>
                    📈 The <strong className="text-[var(--text)] font-bold">Progress</strong> screen tracks your Levels, total XP, Daily Streaks, and unlocking achievements.
                  </p>
                  <p>
                    🔥 The <strong className="text-[var(--text)] font-bold">Keyboard Heatmap</strong> visually highlights keys you mistype most:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs md:text-sm">
                    <li><span className="font-semibold text-[var(--text)]">Color Density:</span> The <span className="font-bold text-[var(--incorrect)]">darker / more intense</span> the red highlight on a key is, the more mistakes you have made on it.</li>
                    <li><span className="font-semibold text-[var(--text)]">Error Counts:</span> Simply <strong className="text-[var(--text)] font-bold">move your mouse cursor (hover)</strong> over any key on the heatmap to view the exact number of errors recorded for that key.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-bold text-[var(--text)]">
                Try Out Backspacing & Typing!
              </h2>
              <p className="text-sm text-[var(--text-dim)]">
                Type the phrase below. Use <span className="font-semibold text-[var(--caret)]">Backspace</span> to fix any mistakes.
              </p>

              {/* Typing Display Container */}
              <div
                onClick={() => tryOutInputRef.current?.focus()}
                className="mt-3 flex flex-col justify-center items-center rounded-lg bg-[var(--bg)] p-4 border border-[var(--bg-secondary)] cursor-pointer font-mono select-none"
              >
                <div className="text-2xl tracking-wider flex flex-wrap justify-center gap-x-1">
                  {tryOutTarget.split('').map((char, index) => {
                    let statusClass = 'text-[var(--text-dim)] opacity-60' // pending
                    const isCaret = index === tryOutInput.length

                    if (index < tryOutInput.length) {
                      statusClass = tryOutInput[index] === char
                        ? 'text-[var(--correct)]'
                        : 'text-[var(--incorrect)] underline decoration-[var(--incorrect)]'
                    }

                    return (
                      <span key={index} className={`relative ${statusClass}`}>
                        {char === ' ' ? '\u00A0' : char}
                        {isCaret && (
                          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--caret)] animate-pulse" />
                        )}
                      </span>
                    )
                  })}
                </div>

                {/* Hidden input to receive keystrokes */}
                <input
                  ref={tryOutInputRef}
                  type="text"
                  value={tryOutInput}
                  onChange={handleTryOutChange}
                  className="absolute opacity-0 pointer-events-none w-0 h-0"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
              </div>

              {isTryOutCompleted && (
                <div className="mt-3 text-center text-sm font-semibold text-[var(--correct)] animate-bounce">
                  ✨ Perfect! You have mastered the basics.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Progress indicators & Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-[var(--bg-secondary)] pt-4">
          {/* Dot progress */}
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <span
                key={num}
                onClick={() => setStep(num)}
                className={`h-2 w-2 rounded-full cursor-pointer transition-all duration-300 ${step === num ? 'bg-[var(--accent)] w-4' : 'bg-[var(--bg-secondary)] hover:bg-[var(--text-dim)]'
                  }`}
              />
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="btn-secondary py-1.5 px-3 text-sm cursor-pointer"
              >
                Back
              </button>
            )}

            {step < 6 ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn-primary py-1.5 px-4 text-sm font-semibold cursor-pointer"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSkip}
                className="btn-primary py-1.5 px-4 text-sm font-semibold transition cursor-pointer"
              >
                Finish & Play
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
