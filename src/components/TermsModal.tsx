interface TermsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function TermsModal({ isOpen, onClose }: TermsModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm transition-opacity duration-300">
      <div className="relative w-full max-w-2xl rounded-2xl border border-[var(--bg-secondary)] bg-[var(--surface)] p-6 shadow-2xl md:p-8 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--bg-secondary)]/30 pb-4 mb-4">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text)]">
            Terms & Conditions 📜
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-[var(--text-dim)] hover:text-[var(--accent)] transition cursor-pointer font-bold"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-5 text-sm leading-relaxed text-[var(--text)]/90 font-sans custom-scrollbar">
          
          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">1. Acceptance of Terms</h3>
            <p>
              By accessing and using Keyboard Warrior, you agree to comply with and be bound by these Terms and Conditions. If you do not agree, please do not use the application.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">2. Local-First Privacy Architecture</h3>
            <div className="rounded-lg bg-[var(--bg)] p-3 border border-[var(--bg-secondary)] text-xs text-[var(--text-dim)] space-y-2">
              <p className="font-semibold text-[var(--text)]">🔒 Your Data Stays in Your Hands:</p>
              <p>
                Keyboard Warrior is built as a local-first application. All typing statistics, XP levels, daily streaks, speed achievements, settings, and mistyped keys (heatmap) are stored <strong className="font-semibold text-[var(--accent)]">exclusively in your browser's local storage (<code className="font-mono bg-[var(--bg-secondary)]/40 px-1.5 py-0.5 rounded text-[11px]">LocalStorage</code>)</strong>.
              </p>
              <p>
                We do not maintain servers, database logs, or analytics scripts that transmit your keystrokes or performance data. Your typing is completely private, local, and secure. Clearing your browser's local storage or application site data will erase your stats.
              </p>
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">3. User Conduct</h3>
            <p>
              Keyboard Warrior is intended for manual speed-typing practice and personal typing training. You agree not to attempt to automate typing tests using scripts, macros, key-injection extensions, or botting frameworks. The gamified XP and badges are for your own self-improvement.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">4. Intellectual Property & Sourced Data</h3>
            <p>
              The code snippets and quotes bundled inside this application are used solely for offline educational and training purposes. The quotes are sourced from the open API project <code className="font-mono bg-[var(--bg-secondary)]/40 px-1 rounded text-[11px]">Quotable</code> (licensed under MIT), and word lists are sourced from Peter Norvig's <code className="font-mono bg-[var(--bg-secondary)]/40 px-1 rounded text-[11px]">google-10000-english</code> corpus. These are copyright of their respective owners.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">5. Disclaimer of Warranties</h3>
            <p>
              Keyboard Warrior is provided on an "as-is" and "as-available" basis without warranties of any kind. Speed calculations, consistency graphs, and typing heatmaps are for informational and practice purposes only. We make no guarantees regarding accuracy of statistics, performance, or compatibility with custom keyboard layouts or mobile interfaces.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">6. Modifications</h3>
            <p>
              Since Keyboard Warrior is self-contained and operates purely client-side, updates to these terms or features will take effect automatically upon loading the updated web application files.
            </p>
          </section>

        </div>

        {/* Footer buttons */}
        <div className="border-t border-[var(--bg-secondary)]/30 pt-4 mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-primary py-1.5 px-6 text-sm font-semibold cursor-pointer"
          >
            I Understand
          </button>
        </div>

      </div>
    </div>
  )
}
