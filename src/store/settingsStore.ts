import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  Difficulty,
  TestMode,
  TimeDuration,
  WordCount,
} from '../engine/types'

interface SettingsState {
  mode: TestMode
  timeDuration: TimeDuration
  wordCount: WordCount
  punctuation: boolean
  numbers: boolean
  difficulty: Difficulty
  theme: string
  showLiveWpm: boolean
  customText: string
  setMode: (mode: TestMode) => void
  setTimeDuration: (d: TimeDuration) => void
  setWordCount: (c: WordCount) => void
  setPunctuation: (v: boolean) => void
  setNumbers: (v: boolean) => void
  setDifficulty: (d: Difficulty) => void
  setTheme: (t: string) => void
  setShowLiveWpm: (v: boolean) => void
  setCustomText: (t: string) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      mode: 'time',
      timeDuration: 30,
      wordCount: 25,
      punctuation: false,
      numbers: false,
      difficulty: 'normal',
      theme: 'dracula',
      showLiveWpm: true,
      customText: '',
      setMode: (mode) => set({ mode }),
      setTimeDuration: (timeDuration) => set({ timeDuration }),
      setWordCount: (wordCount) => set({ wordCount }),
      setPunctuation: (punctuation) => set({ punctuation }),
      setNumbers: (numbers) => set({ numbers }),
      setDifficulty: (difficulty) => set({ difficulty }),
      setTheme: (theme) => set({ theme }),
      setShowLiveWpm: (showLiveWpm) => set({ showLiveWpm }),
      setCustomText: (customText) => set({ customText }),
    }),
    { name: 'kw-settings' },
  ),
)
