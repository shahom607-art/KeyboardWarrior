# ⚔️ Keyboard Warrior

Keyboard Warrior is a high-performance, keyboard-driven typing tutor web application designed for deliberate practice, precision training, and aesthetic customization. Decoupling core keyboard logic from the rendering cycle, the project features extensive practice modes (including custom code and Zen modes), RPG-style leveling mechanics, and an interactive keyboard mistype heatmap.

## ✨ Features

* **8 Distinct Practice Modes**:
  * `Time`: Race against the clock over fixed intervals (15, 30, 60, or 120 seconds).
  * `Words`: Maintain precision over fixed word targets (10, 25, 50, or 100 words).
  * `Quote`: Type real-world quotes sourced from a filtered library with historical author attribution.
  * `Numbers`: Build muscle memory with randomized digit groupings.
  * `Caps`: Shift-key practice with alternating uppercase and lowercase character streams.
  * `Code`: Type syntax blocks spanning languages like C, C++, Java, JS, Python, and SQL.
  * `Gibberish`: Train raw finger dexterity using randomized trigram and bigram letter structures.
  * `Zen`: Paste custom practice text (such as studying material or specific code snippets) to practice at your own pace.
* **RPG-Style Gamification & XP**:
  * Gain XP per test computed using speed, accuracy, and typing consistency:
    $$\text{XP} = 10 + \lfloor\text{WPM} \times 0.5\rfloor + \lfloor\text{Accuracy} \times 0.2\rfloor + \lfloor\text{Consistency} \times 0.1\rfloor$$
  * Advance levels dynamically based on the progression formula: $\text{Level} = \lfloor\sqrt{\text{Total XP} / 100}\rfloor + 1$.
* **37 Unlockable Achievements**: Native milestone tracking for speed, accuracy, volume, consecutive daily streaks, difficulty completions, and specific mode accomplishments.
* **Visual Keyboard Mistype Heatmap**: Highlights weak keys in real-time. Hovering over keys displays exact mistype counts, with intensity styling calculated dynamically:
  $$\text{Intensity} = \frac{\text{Key Mistypes}}{\text{Max Recorded Mistypes}}$$
* **Keyboard-Driven Command Palette**: Full accessibility with Pacocoursey's `cmdk`. Press `Esc` to toggle the panel and search or execute commands (restart tests, toggle live WPM, swap difficulty, modify text lengths, or select themes).
* **20 Theme Schemes**: Includes Dracula, Nord, Rosé Pine, Catppuccin, Tokyo Night, Laserwave, Matrix, Cyberpunk, and more, adapting the canvas dynamically with runtime CSS custom variable injections.
* **Strict Difficulty Levels**:
  * `Normal`: General typing test allowing normal backspace corrections.
  * `Expert`: Prevents committing words (via Space) if the current word has active uncorrected errors.
  * `Master`: Instant failure upon a single mistyped character.

---

## 🛠 Tech Stack

* **Frontend Framework**: [React 19](https://react.dev/) (custom hook design pattern decoupling linter-friendly engine logic from views)
* **Build Tooling**: [Vite 8](https://vite.dev/) & [TypeScript](https://www.typescriptlang.org/)
* **State Management**: [Zustand 5](https://github.com/pmndrs/zustand) (integrated with local persistence middleware for offline progress cache)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS custom variables for custom color-mix themes
* **Command Menu**: [cmdk](https://github.com/pacocoursey/cmdk)
* **Visual Analytics**: [Recharts 3](https://recharts.org/)
* **Linters & Testers**: [Oxlint](https://github.com/oxc-project/oxc) (for lint rule checks) and [Vitest](https://vitest.dev/) (for engine unit tests)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18+) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shahom607-art/KeyboardWarrior.git
   cd KeyboardWarrior
   ```

2. Install dependencies using NPM:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

### Commands

* **Run Development Server**: `npm run dev`
* **Build App**: `npm run build`
* **Run Unit Tests**: `npm run test`
* **Code Linter**: `npm run lint`

---

## 📁 Project Structure

```
keyboardwarrior/
├── public/                 # Static assets (Favicons, SVG sprite icons)
├── src/
│   ├── components/         # Reusable React UI views (Heatmap, Stats, Modals, WordStream)
│   ├── data/               # Local dictionaries, quotes datasets, and attributions
│   ├── engine/             # Logic decoupling layers:
│   │   ├── metrics.ts      # Math equations (WPM, Accuracy, Consistency standard deviation)
│   │   ├── typingEngine.ts # Input capture, validation, state machine
│   │   └── wordGenerator.ts# Pseudo-random word and syntax generators
│   ├── hooks/              # Custom hooks coordinating typing state and timers
│   ├── store/              # Zustand global state configurations (settings, user achievements)
│   ├── themes/             # Stylized CSS theme variable configurations
│   ├── App.tsx             # Root page layout manager
│   ├── index.css           # Global typography, colors, and keyframe animations
│   └── main.tsx            # DOM root registration
├── tsconfig.json           # TypeScript compilation configurations
└── vite.config.ts          # Vite build and plugin configurations
```

---

## 🗺 Roadmap / Future Improvements

* [ ] **Audio Soundscapes**: Include mechanical click sound selectors (Cherry MX Blue, Red, Brown, or custom bubble pop sounds) to increase typing satisfaction.
* [ ] **Custom Theme Editor**: Build a visual dashboard allowing users to build and save custom colors directly to their profile.
* [ ] **Bigram & Trigram Heatmap Profiles**: Expand mistake statistics to show sequence errors (e.g. `th`, `ing`, `ion`) to help users isolate stutter triggers.
* [ ] **Multiplayer Typing Duels**: Implement WebSockets for real-time race lobbies to compete with friends.
* [ ] **Offline Standalone Installer**: Pack as an Electron or Tauri wrapper for desktop accessibility with low system latency.

---

## 📄 License

Distributed under the MIT License. See [ATTRIBUTION.md](file:///d:/keyboardwarrior/src/data/ATTRIBUTION.md) for data attribution notices related to quotes and dictionaries bundled in this repository.
