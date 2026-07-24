import type { Keystroke } from './types'

export function elapsedMinutes(elapsedMs: number): number {
  return elapsedMs / 60000
}

export function calculateWpm(correctChars: number, elapsedMs: number): number {
  const minutes = elapsedMinutes(elapsedMs)
  if (minutes <= 0 || elapsedMs < 1000) return 0
  return (correctChars / 5) / minutes
}

export function calculateRawWpm(totalCharsTyped: number, elapsedMs: number): number {
  const minutes = elapsedMinutes(elapsedMs)
  if (minutes <= 0 || elapsedMs < 1000) return 0
  return (totalCharsTyped / 5) / minutes
}

export function calculateAccuracy(correctKeystrokes: number, totalKeystrokes: number): number {
  if (totalKeystrokes === 0) return 0
  return (correctKeystrokes / totalKeystrokes) * 100
}

/**
 * Consistency from coefficient of variation of raw WPM samples (1 per second).
 * CV = population stdDev / mean; score = clamp(0, 100, round(100 * (1 - CV))).
 */
export function calculateConsistency(rawWpmSamples: number[]): number {
  if (rawWpmSamples.length === 0) return 100

  const n = rawWpmSamples.length
  const mean = rawWpmSamples.reduce((sum, s) => sum + s, 0) / n
  if (mean === 0) return 0

  const variance = rawWpmSamples.reduce((sum, s) => sum + (s - mean) ** 2, 0) / n
  const stdDev = Math.sqrt(variance)
  const cv = stdDev / mean

  return Math.max(0, Math.min(100, Math.round(100 * (1 - cv))))
}

export function countStats(
  expectedText: string,
  typedChars: CharEntry[],
  keystrokes: Keystroke[],
): {
  correctChars: number
  incorrectChars: number
  extraChars: number
  missedChars: number
  correctKeystrokes: number
  totalKeystrokes: number
  totalCharsTyped: number
} {
  let correctChars = 0
  let incorrectChars = 0
  let extraChars = 0

  for (const entry of typedChars) {
    if (entry.status === 'correct') correctChars++
    else if (entry.status === 'incorrect') incorrectChars++
    else if (entry.status === 'extra') extraChars++
  }

  const typedCount = typedChars.filter((c) => c.status !== 'extra').length
  const missedChars = Math.max(0, expectedText.length - typedCount)

  const correctKeystrokes = keystrokes.filter((k) => k.isCorrect).length
  const totalKeystrokes = keystrokes.length
  const totalCharsTyped = keystrokes.length

  return {
    correctChars,
    incorrectChars,
    extraChars,
    missedChars,
    correctKeystrokes,
    totalKeystrokes,
    totalCharsTyped,
  }
}

export interface CharEntry {
  char: string
  status: 'correct' | 'incorrect' | 'extra'
}

export function buildWpmSamples(
  keystrokes: Keystroke[],
  durationMs: number,
): { second: number; wpm: number; rawWpm: number }[] {
  const durationSeconds = Math.floor(durationMs / 1000)
  if (durationSeconds < 1) return []

  const samples: { second: number; wpm: number; rawWpm: number }[] = []

  for (let t = 1; t <= durationSeconds; t++) {
    const cutoff = keystrokes[0]?.timestamp
      ? keystrokes[0].timestamp + t * 1000
      : t * 1000

    const upToT = keystrokes.filter((k) => k.timestamp <= cutoff)
    const correct = upToT.filter((k) => k.isCorrect).length
    const total = upToT.length
    const elapsedMs = t * 1000

    samples.push({
      second: t,
      wpm: calculateWpm(correct, elapsedMs),
      rawWpm: calculateRawWpm(total, elapsedMs),
    })
  }

  return samples
}

export function rawWpmSamplesFromTimeline(
  wpmOverTime: { rawWpm: number }[],
): number[] {
  return wpmOverTime.map((s) => s.rawWpm)
}
