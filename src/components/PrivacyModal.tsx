interface PrivacyModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm transition-opacity duration-300">
      <div className="relative w-full max-w-2xl rounded-2xl border border-[var(--bg-secondary)] bg-[var(--surface)] p-6 shadow-2xl md:p-8 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--bg-secondary)]/30 pb-4 mb-4">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text)]">
            Privacy Policy 🔒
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
            <h3 className="text-base font-semibold text-[var(--accent)]">1. Introduction</h3>
            <p>
              Keyboard Warrior is committed to protecting your privacy. This Privacy Policy details how we handle information inside our application. Unlike traditional websites, Keyboard Warrior is designed with privacy at its core.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">2. Data Privacy & Local-First Philosophy</h3>
            <div className="rounded-lg bg-[var(--bg)] p-3 border border-[var(--bg-secondary)] text-xs text-[var(--text-dim)] space-y-2">
              <p className="font-semibold text-[var(--text)]">🔒 Your Data Stays in Your Hands:</p>
              <p>
                All typing statistics (WPM, accuracy, consistency, test completion history), XP levels, daily streaks, unlocked speed achievements, settings, and mistyped keys (used for the heatmap) are stored <strong className="font-semibold text-[var(--accent)]">exclusively in your browser's local storage (<code className="font-mono bg-[var(--bg-secondary)]/40 px-1.5 py-0.5 rounded text-[11px]">LocalStorage</code>)</strong>.
              </p>
              <p>
                We do not maintain backend databases, user accounts, cloud storage, or logging servers. No typing history, performance metrics, or keystroke information ever leaves your device.
              </p>
            </div>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">3. Keystroke & Input Privacy</h3>
            <p>
              We prioritize the security of your keystrokes. Keyboard Warrior runs entirely client-side. The characters you type during tests are never recorded, monitored, transmitted, or logged. We do not use telemetry or analytics libraries (such as Google Analytics or Hotjar) to monitor your behavior.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">4. Third-Party Services</h3>
            <p>
              Our application uses open-source tools and external APIs for specific tasks:
            </p>
            <ul className="list-disc list-inside pl-2 space-y-1 text-xs text-[var(--text-dim)]">
              <li>
                <strong>Quotable API:</strong> Used to fetch quotes for typing practice. These fetch requests are performed directly from your browser to the public API endpoint. No identifying information is transmitted.
              </li>
              <li>
                <strong>Google Fonts:</strong> Web typography is loaded directly from Google CDN.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">5. Data Deletion</h3>
            <p>
              Because your data is stored locally in your browser's storage, you have complete control over it. You can erase all your records, stats, history, and achievements at any time by:
            </p>
            <ul className="list-disc list-inside pl-2 space-y-1 text-xs text-[var(--text-dim)]">
              <li>Clearing site data or local storage using browser settings.</li>
              <li>Running the "Reset All Data" option inside the application's settings panel.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">6. Children's Privacy</h3>
            <p>
              Our application is safe for users of all ages. Because we do not collect any personal data, we do not knowingly solicit or collect data from children under 13.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-[var(--accent)]">7. Contact Information</h3>
            <p>
              Since we do not host a server or backend service, if you have any questions or feedback regarding the application's source code or privacy mechanics, you can inspect the repository or open an issue on the project's source repository.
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
