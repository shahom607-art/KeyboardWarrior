import { describe, expect, it } from 'vitest'
import {
  calculateAccuracy,
  calculateConsistency,
  calculateRawWpm,
  calculateWpm,
} from './metrics'

describe('WPM', () => {
  it('50 correct chars in 60s → WPM = 10', () => {
    expect(calculateWpm(50, 60_000)).toBe(10)
  })

  it('300 correct chars in 60s → WPM = 60', () => {
    expect(calculateWpm(300, 60_000)).toBe(60)
  })
})

describe('Raw WPM', () => {
  it('50 correct + 10 incorrect (60 total) in 60s → Raw WPM = 12', () => {
    expect(calculateRawWpm(60, 60_000)).toBe(12)
  })

  it('300 chars in 60s → Raw WPM = 60', () => {
    expect(calculateRawWpm(300, 60_000)).toBe(60)
  })
})

describe('Accuracy', () => {
  it('50 correct of 60 keystrokes → 83.333…%', () => {
    expect(calculateAccuracy(50, 60)).toBeCloseTo(83.333333, 4)
  })

  it('300 correct of 300 keystrokes → 100%', () => {
    expect(calculateAccuracy(300, 300)).toBe(100)
  })

  it('0 keystrokes → 0%', () => {
    expect(calculateAccuracy(0, 0)).toBe(0)
  })
})

describe('Consistency', () => {
  it('duration < 1s equivalent (no samples) → 100%', () => {
    expect(calculateConsistency([])).toBe(100)
  })

  it('steady 60 raw WPM every second → CV = 0 → 100%', () => {
    const samples = Array.from({ length: 60 }, () => 60)
    expect(calculateConsistency(samples)).toBe(100)
  })

  it('samples [0, 120]: mean=60, stdDev=60, CV=1.0 → 0%', () => {
    // mean = (0 + 120) / 2 = 60
    // population variance = ((0-60)² + (120-60)²) / 2 = (3600 + 3600) / 2 = 3600
    // stdDev = 60, CV = 60/60 = 1.0, consistency = 100 * (1 - 1) = 0
    expect(calculateConsistency([0, 120])).toBe(0)
  })

  it('samples [30, 90]: mean=60, stdDev=30, CV=0.5 → 50%', () => {
    // population variance = ((30-60)² + (90-60)²) / 2 = (900 + 900) / 2 = 900
    // stdDev = 30, CV = 0.5, consistency = 50
    expect(calculateConsistency([30, 90])).toBe(50)
  })
})
