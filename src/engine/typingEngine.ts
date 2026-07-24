import type {
  Keystroke,
  TestConfig,
  TestResult,
  TestStatus,
} from './types'
import {
  buildWpmSamples,
  calculateAccuracy,
  calculateConsistency,
  calculateRawWpm,
  calculateWpm,
  countStats,
  rawWpmSamplesFromTimeline,
  type CharEntry,
} from './metrics'

export interface TypingEngineState {
  status: TestStatus
  text: string
  quoteAuthor?: string
  cursorIndex: number
  typedChars: CharEntry[]
  keystrokes: Keystroke[]
  startTime: number | null
  endTime: number | null
  wordsCompleted: number
  targetWords: number | null
  timeLimitMs: number | null
  timeRemainingMs: number | null
  currentWordHadError: boolean
  failReason?: string
}

export function createInitialState(
  text: string,
  config: TestConfig,
  quoteAuthor?: string,
): TypingEngineState {
  const timeLimitMs = config.mode === 'time' ? config.timeDuration * 1000 : null
  const targetWords = config.mode === 'words' ? config.wordCount : null

  return {
    status: 'ready',
    text,
    quoteAuthor,
    cursorIndex: 0,
    typedChars: [],
    keystrokes: [],
    startTime: null,
    endTime: null,
    wordsCompleted: 0,
    targetWords,
    timeLimitMs,
    timeRemainingMs: timeLimitMs,
    currentWordHadError: false,
  }
}

function isWordBoundary(text: string, index: number): boolean {
  return index > 0 && text[index - 1] === ' ' && text[index] !== ' '
}

function countWordsUpTo(text: string, index: number): number {
  if (index <= 0) return 0
  const slice = text.slice(0, index)
  return slice.trim() ? slice.trim().split(/\s+/).length : 0
}

function buildResult(
  state: TypingEngineState,
  config: TestConfig,
): TestResult {
  const elapsedMs =
    state.endTime && state.startTime
      ? state.endTime - state.startTime
      : state.startTime
        ? performance.now() - state.startTime
        : 0

  const stats = countStats(state.text, state.typedChars, state.keystrokes)
  const wpmOverTime = buildWpmSamples(state.keystrokes, elapsedMs)
  const rawSamples = rawWpmSamplesFromTimeline(wpmOverTime)

  const modeLabels: Record<string, string> = {
    time: `${config.timeDuration} seconds`,
    words: `${config.wordCount} words`,
    quote: 'Quote',
    numbers_only: 'Numbers Only',
    capital_case: 'Capital & Lower',
    code: 'Code Snippets',
    gibberish: 'Gibberish',
    zen: 'Zen',
  }

  return {
    wpm: calculateWpm(stats.correctChars, elapsedMs),
    rawWpm: calculateRawWpm(stats.totalCharsTyped, elapsedMs),
    accuracy: calculateAccuracy(stats.correctKeystrokes, stats.totalKeystrokes),
    consistency: calculateConsistency(rawSamples),
    durationMs: elapsedMs,
    correctChars: stats.correctChars,
    incorrectChars: stats.incorrectChars,
    extraChars: stats.extraChars,
    missedChars: stats.missedChars,
    correctKeystrokes: stats.correctKeystrokes,
    totalKeystrokes: stats.totalKeystrokes,
    wpmOverTime,
    mode: config.mode,
    modeLabel: modeLabels[config.mode] ?? config.mode,
    difficulty: config.difficulty,
  }
}

function finishState(state: TypingEngineState): TypingEngineState {
  return {
    ...state,
    status: 'finished',
    endTime: performance.now(),
  }
}

function failState(state: TypingEngineState, reason: string): TypingEngineState {
  return {
    ...state,
    status: 'failed',
    endTime: performance.now(),
    failReason: reason,
  }
}

export function handleKeyInput(
  state: TypingEngineState,
  key: string,
  config: TestConfig,
): TypingEngineState {
  if (state.status === 'finished' || state.status === 'failed') return state

  const now = performance.now()
  let next = { ...state }

  if (next.status === 'ready') {
    next = { ...next, status: 'active', startTime: now }
  }

  if (next.status !== 'active') return next

  // 1. Handle Backspace and Ctrl-Backspace
  if (key === 'Backspace' || key === 'Ctrl-Backspace') {
    if (key === 'Ctrl-Backspace') {
      // 1. If we have extra characters beyond text end, remove them
      if (next.typedChars.length > next.cursorIndex) {
        next = {
          ...next,
          typedChars: next.typedChars.slice(0, next.cursorIndex),
          keystrokes: [
            ...next.keystrokes,
            { timestamp: now, expected: '', typed: 'Ctrl-Backspace', isCorrect: false },
          ],
        }
      }
      // 2. Now backspace the word up to the previous word boundary (previous space or start of text)
      if (next.cursorIndex > 0) {
        let targetIndex = next.cursorIndex - 1
        // If the character immediately before cursor is a space, delete it and search for the start of the word
        while (targetIndex > 0 && next.text[targetIndex] === ' ') {
          targetIndex--
        }
        // Find the beginning of the word (i.e. non-space characters)
        while (targetIndex > 0 && next.text[targetIndex] !== ' ') {
          targetIndex--
        }
        // If we stopped at a space, the word starts after the space
        if (next.text[targetIndex] === ' ') {
          targetIndex++
        }
        next = {
          ...next,
          cursorIndex: targetIndex,
          typedChars: next.typedChars.slice(0, targetIndex),
          keystrokes: [
            ...next.keystrokes,
            { timestamp: now, expected: '', typed: 'Ctrl-Backspace', isCorrect: false },
          ],
        }
      }
    } else {
      // Normal Backspace
      if (next.typedChars.length > next.cursorIndex) {
        // Remove trailing extra characters
        next = {
          ...next,
          typedChars: next.typedChars.slice(0, -1),
          keystrokes: [
            ...next.keystrokes,
            { timestamp: now, expected: '', typed: 'Backspace', isCorrect: false },
          ],
        }
      } else if (next.cursorIndex > 0) {
        // Backspace a regular typed character
        next = {
          ...next,
          cursorIndex: next.cursorIndex - 1,
          typedChars: next.typedChars.slice(0, -1),
          keystrokes: [
            ...next.keystrokes,
            { timestamp: now, expected: '', typed: 'Backspace', isCorrect: false },
          ],
        }
      }
    }

    // Update currentWordHadError based on active errors in the current word
    let wordStartIndex = 0
    for (let i = next.cursorIndex - 1; i >= 0; i--) {
      if (next.text[i] === ' ') {
        wordStartIndex = i + 1
        break
      }
    }
    let activeError = false
    for (let i = wordStartIndex; i < next.cursorIndex; i++) {
      if (next.typedChars[i]?.status === 'incorrect') {
        activeError = true
        break
      }
    }
    next.currentWordHadError = activeError

    return next
  }

  const expected = next.text[next.cursorIndex]

  // 2. Handle Space (with Expert difficulty check)
  if (key === ' ') {
    const isSpaceCorrect = key === expected
    if (config.difficulty === 'expert' && (next.currentWordHadError || !isSpaceCorrect)) {
      return failState(next, 'Incorrect word in Expert mode')
    }
  }

  if (expected === undefined) {
    // Extra chars beyond text end
    if (key.length === 1) {
      const keystroke: Keystroke = {
        timestamp: now,
        expected: '',
        typed: key,
        isCorrect: false,
      }
      next = {
        ...next,
        typedChars: [...next.typedChars, { char: key, status: 'extra' }],
        keystrokes: [...next.keystrokes, keystroke],
      }
    }
    return next
  }

  const isCorrect = key === expected
  const keystroke: Keystroke = {
    timestamp: now,
    expected,
    typed: key,
    isCorrect,
  }

  next = {
    ...next,
    typedChars: [
      ...next.typedChars,
      { char: key, status: isCorrect ? 'correct' : 'incorrect' },
    ],
    keystrokes: [...next.keystrokes, keystroke],
    cursorIndex: next.cursorIndex + 1,
  }

  // Update currentWordHadError based on active errors in the current word
  if (key === ' ') {
    next.currentWordHadError = false
  } else {
    let wordStartIndex = 0
    for (let i = next.cursorIndex - 1; i >= 0; i--) {
      if (next.text[i] === ' ') {
        wordStartIndex = i + 1
        break
      }
    }
    let activeError = false
    for (let i = wordStartIndex; i < next.cursorIndex; i++) {
      if (next.typedChars[i]?.status === 'incorrect') {
        activeError = true
        break
      }
    }
    next.currentWordHadError = activeError
  }

  if (config.difficulty === 'master' && !isCorrect) {
    return failState(next, 'Incorrect keystroke in Master mode')
  }

  // Words mode completion
  if (config.mode === 'words' && next.targetWords !== null) {
    const wordsDone = countWordsUpTo(next.text, next.cursorIndex)
    if (wordsDone >= next.targetWords) {
      return finishState(next)
    }
  }

  // Quote/zen/numbers/capital/code/gibberish completion at end of text
  if (
    (config.mode === 'quote' ||
      config.mode === 'zen' ||
      config.mode === 'numbers_only' ||
      config.mode === 'capital_case' ||
      config.mode === 'code' ||
      config.mode === 'gibberish') &&
    next.cursorIndex >= next.text.length
  ) {
    return finishState(next)
  }

  return next
}

export function tickTimer(
  state: TypingEngineState,
): TypingEngineState {
  if (state.status !== 'active' || state.timeLimitMs === null || !state.startTime) {
    return state
  }

  const elapsed = performance.now() - state.startTime
  const remaining = Math.max(0, state.timeLimitMs - elapsed)

  if (remaining <= 0) {
    return finishState({ ...state, timeRemainingMs: 0 })
  }

  return { ...state, timeRemainingMs: remaining }
}

export function getLiveWpm(state: TypingEngineState): number {
  if (!state.startTime) return 0
  const elapsed = performance.now() - state.startTime
  const correct = state.keystrokes.filter((k) => k.isCorrect).length
  return calculateWpm(correct, elapsed)
}

export function getLiveRawWpm(state: TypingEngineState): number {
  if (!state.startTime) return 0
  const elapsed = performance.now() - state.startTime
  return calculateRawWpm(state.keystrokes.length, elapsed)
}

export function buildTestResult(
  state: TypingEngineState,
  config: TestConfig,
): TestResult {
  return buildResult(state, config)
}

export function getModeKey(config: TestConfig): string {
  switch (config.mode) {
    case 'time':
      return `time-${config.timeDuration}`
    case 'words':
      return `words-${config.wordCount}`
    case 'quote':
      return 'quote'
    case 'numbers_only':
      return 'numbers_only'
    case 'capital_case':
      return 'capital_case'
    case 'code':
      return 'code'
    case 'gibberish':
      return 'gibberish'
    case 'zen':
      return 'zen'
  }
}

export { buildResult, countWordsUpTo, isWordBoundary }
