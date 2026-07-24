export type TestMode = 'time' | 'words' | 'quote' | 'zen' | 'numbers_only' | 'capital_case' | 'code' | 'gibberish'
export type Difficulty = 'normal' | 'expert' | 'master'
export type TestStatus = 'idle' | 'ready' | 'active' | 'finished' | 'failed'
export type TimeDuration = 15 | 30 | 60 | 120
export type WordCount = 10 | 25 | 50 | 100

export interface Keystroke {
  timestamp: number
  expected: string
  typed: string
  isCorrect: boolean
}

export interface CharState {
  char: string
  status: 'pending' | 'correct' | 'incorrect' | 'extra'
}

export interface TestConfig {
  mode: TestMode
  timeDuration: TimeDuration
  wordCount: WordCount
  punctuation: boolean
  numbers: boolean
  difficulty: Difficulty
  customText?: string
}

export interface Quote {
  id: string
  text: string
  author: string
}

export interface TestResult {
  wpm: number
  rawWpm: number
  accuracy: number
  consistency: number
  durationMs: number
  correctChars: number
  incorrectChars: number
  extraChars: number
  missedChars: number
  correctKeystrokes: number
  totalKeystrokes: number
  wpmOverTime: { second: number; wpm: number; rawWpm: number }[]
  mode: TestMode
  modeLabel: string
  difficulty: Difficulty
}

export interface PersonalBest {
  wpm: number
  rawWpm: number
  accuracy: number
  consistency: number
  date: string
}
