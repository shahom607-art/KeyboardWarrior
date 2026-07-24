import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { PersonalBest, TestResult } from '../engine/types'
import { getModeKey } from '../engine/typingEngine'
import type { TestConfig } from '../engine/types'

export interface Badge {
  id: string
  name: string
  description: string
  unlockedAt?: string
}

const ALL_BADGES: Omit<Badge, 'unlockedAt'>[] = [
  // Speed
  { id: 'first-test', name: 'First Steps', description: 'Complete your first typing test' },
  { id: 'first-60', name: 'Speed Starter', description: 'Reach 60 WPM on any test' },
  { id: 'speed-demon', name: 'Speed Demon', description: 'Reach 100 WPM on any test' },
  { id: 'speed-120', name: 'Hyper Sonic', description: 'Reach 120 WPM on any test' },
  { id: 'speed-150', name: 'Typing Deity', description: 'Reach 150 WPM on any test' },

  // Accuracy & Consistency
  { id: 'perfectionist', name: 'Perfectionist', description: '100% accuracy on a 25+ word test' },
  { id: 'accuracy-98', name: 'Sniper', description: 'Reach 98%+ accuracy on a 50+ word test' },
  { id: 'consistent', name: 'Consistent', description: 'Score 90%+ consistency' },
  { id: 'consistency-95', name: 'Metronome', description: 'Score 95%+ consistency' },
  { id: 'flawless-quote', name: 'Flawless Finish', description: '100% accuracy on a Quote test' },

  // Volume
  { id: 'tests-10', name: 'Tenacious', description: 'Complete 10 typing tests' },
  { id: 'tests-50', name: 'Half Centurion', description: 'Complete 50 typing tests' },
  { id: 'centurion', name: 'Centurion', description: 'Complete 100 typing tests' },
  { id: 'tests-250', name: 'Dedicated', description: 'Complete 250 typing tests' },
  { id: 'tests-500', name: 'Typing Marathoner', description: 'Complete 500 typing tests' },
  { id: 'tests-1000', name: 'Keyboard Veteran', description: 'Complete 1000 typing tests' },

  // XP
  { id: 'xp-1000', name: 'XP Novice', description: 'Accumulate 1,000 total XP' },
  { id: 'xp-5000', name: 'XP Adept', description: 'Accumulate 5,000 total XP' },
  { id: 'xp-20000', name: 'XP Master', description: 'Accumulate 20,000 total XP' },
  { id: 'xp-100000', name: 'XP Grandmaster', description: 'Accumulate 100,000 total XP' },

  // Streaks
  { id: 'streak-3', name: 'Three Day Warmup', description: 'Maintain a 3-day typing streak' },
  { id: 'week-warrior', name: 'Week Warrior', description: 'Maintain a 7-day typing streak' },
  { id: 'streak-14', name: 'Fortnight Fighter', description: 'Maintain a 14-day typing streak' },
  { id: 'streak-30', name: 'Monthly Devoted', description: 'Maintain a 30-day typing streak' },

  // Difficulty
  { id: 'expert-win', name: 'Expert Challenger', description: 'Complete a test in Expert mode' },
  { id: 'master-mind', name: 'Master Mind', description: 'Complete a test in Master mode' },
  { id: 'master-10', name: 'Master of Masters', description: 'Complete 10 tests in Master mode' },

  // Modes
  { id: 'numbers-10', name: 'Number Cruncher', description: 'Complete 10 Numbers Only tests' },
  { id: 'numbers-50', name: 'Numpad Ninja', description: 'Complete 50 Numbers Only tests' },
  { id: 'capital-10', name: 'Case Shifter', description: 'Complete 10 Capital & Lower tests' },
  { id: 'capital-50', name: 'Caps Lock Champion', description: 'Complete 50 Capital & Lower tests' },
  { id: 'code-10', name: 'Coder Apprentice', description: 'Complete 10 Code Snippet tests' },
  { id: 'code-50', name: 'Senior Developer', description: 'Complete 50 Code Snippet tests' },
  { id: 'code-100', name: 'Keyboard Architect', description: 'Complete 100 Code Snippet tests' },

  // Session Specifics
  { id: 'time-15', name: 'Quick Sprint', description: 'Complete a 15-second time test at 80+ WPM' },
  { id: 'time-120', name: 'Long Run', description: 'Complete a 120-second time test' },
  { id: 'words-100', name: 'High Volume', description: 'Complete a 100-words test at 70+ WPM' },
  { id: 'zen-completed', name: 'Zen Master', description: 'Complete a custom Zen mode test of 100+ characters' },
]

interface ProgressState {
  totalXP: number
  level: number
  streak: number
  lastTestDate: string | null
  testsCompleted: number
  badges: Badge[]
  personalBests: Record<string, PersonalBest>
  mistypeCounts: Record<string, number>
  lastXpGained: number
  modeStats: Record<string, number>
  difficultyStats: Record<string, number>
  recordTest: (result: TestResult, config: TestConfig, succeeded?: boolean) => {
    xpGained: number
    newBadges: Badge[]
    isPersonalBest: boolean
  }
}

function computeLevel(totalXP: number): number {
  return Math.floor(Math.sqrt(totalXP / 100)) + 1
}

function computeXP(result: TestResult): number {
  const baseXP = 10
  const wpmBonus = Math.floor(result.wpm * 0.5)
  const accuracyBonus = Math.floor(result.accuracy * 0.2)
  const consistencyBonus = Math.floor(result.consistency * 0.1)
  return baseXP + wpmBonus + accuracyBonus + consistencyBonus
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

function updateStreak(lastDate: string | null, streak: number): { streak: number; lastTestDate: string } {
  const today = todayStr()
  if (lastDate === today) return { streak, lastTestDate: today }

  if (!lastDate) return { streak: 1, lastTestDate: today }

  const last = new Date(lastDate + 'T00:00:00')
  const now = new Date(today + 'T00:00:00')
  const diffDays = Math.round((now.getTime() - last.getTime()) / 86400000)

  if (diffDays === 1) return { streak: streak + 1, lastTestDate: today }
  return { streak: 1, lastTestDate: today }
}

function checkBadges(
  result: TestResult,
  config: TestConfig,
  state: {
    testsCompleted: number
    streak: number
    badges: Badge[]
    totalXP: number
    modeStats: Record<string, number>
    difficultyStats: Record<string, number>
  },
  succeeded: boolean,
): Badge[] {
  const unlocked = new Set(state.badges.filter((b) => b.unlockedAt).map((b) => b.id))
  const newlyUnlocked: Badge[] = []
  const now = new Date().toISOString()

  const numTests = state.modeStats['numbers_only'] ?? 0
  const capTests = state.modeStats['capital_case'] ?? 0
  const codeTests = state.modeStats['code'] ?? 0
  const masterTests = state.difficultyStats['master'] ?? 0

  const checks: [string, boolean][] = [
    // Speed
    ['first-test', state.testsCompleted >= 1],
    ['first-60', result.wpm >= 60],
    ['speed-demon', result.wpm >= 100],
    ['speed-120', result.wpm >= 120],
    ['speed-150', result.wpm >= 150],

    // Accuracy & Consistency
    ['perfectionist', result.accuracy === 100 && config.mode === 'words' && config.wordCount >= 25],
    ['accuracy-98', result.accuracy >= 98 && config.mode === 'words' && config.wordCount >= 50],
    ['consistent', result.consistency >= 90],
    ['consistency-95', result.consistency >= 95],
    ['flawless-quote', result.accuracy === 100 && config.mode === 'quote'],

    // Volume & Grind (Tests)
    ['tests-10', state.testsCompleted >= 10],
    ['tests-50', state.testsCompleted >= 50],
    ['centurion', state.testsCompleted >= 100],
    ['tests-250', state.testsCompleted >= 250],
    ['tests-500', state.testsCompleted >= 500],
    ['tests-1000', state.testsCompleted >= 1000],

    // XP
    ['xp-1000', state.totalXP >= 1000],
    ['xp-5000', state.totalXP >= 5000],
    ['xp-20000', state.totalXP >= 20000],
    ['xp-100000', state.totalXP >= 100000],

    // Streaks
    ['streak-3', state.streak >= 3],
    ['week-warrior', state.streak >= 7],
    ['streak-14', state.streak >= 14],
    ['streak-30', state.streak >= 30],

    // Difficulty
    ['expert-win', config.difficulty === 'expert' && succeeded],
    ['master-mind', config.difficulty === 'master' && succeeded],
    ['master-10', masterTests >= 10],

    // Practice Sections
    ['numbers-10', numTests >= 10],
    ['numbers-50', numTests >= 50],
    ['capital-10', capTests >= 10],
    ['capital-50', capTests >= 50],
    ['code-10', codeTests >= 10],
    ['code-50', codeTests >= 50],
    ['code-100', codeTests >= 100],

    // Session specifics
    ['time-15', config.mode === 'time' && config.timeDuration === 15 && result.wpm >= 80],
    ['time-120', config.mode === 'time' && config.timeDuration === 120 && succeeded],
    ['words-100', config.mode === 'words' && config.wordCount === 100 && result.wpm >= 70],
    ['zen-completed', config.mode === 'zen' && result.correctChars >= 100 && succeeded],
  ]

  for (const [id, condition] of checks) {
    if (condition && !unlocked.has(id)) {
      const def = ALL_BADGES.find((b) => b.id === id)!
      newlyUnlocked.push({ ...def, unlockedAt: now })
    }
  }

  return newlyUnlocked
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      totalXP: 0,
      level: 1,
      streak: 0,
      lastTestDate: null,
      testsCompleted: 0,
      badges: ALL_BADGES.map((b) => ({ ...b })),
      personalBests: {},
      mistypeCounts: {},
      lastXpGained: 0,
      modeStats: {},
      difficultyStats: {},

      recordTest: (result, config, succeeded = true) => {
        const state = get()
        const xpGained = computeXP(result)
        const newTotalXP = state.totalXP + xpGained
        const streakUpdate = updateStreak(state.lastTestDate, state.streak)
        const testsCompleted = state.testsCompleted + 1

        const modeKey = getModeKey(config)
        const existing = state.personalBests[modeKey]
        const isPersonalBest = !existing || result.wpm > existing.wpm

        const personalBests = { ...state.personalBests }
        if (isPersonalBest) {
          personalBests[modeKey] = {
            wpm: result.wpm,
            rawWpm: result.rawWpm,
            accuracy: result.accuracy,
            consistency: result.consistency,
            date: new Date().toISOString(),
          }
        }

        const modeStats = { ...state.modeStats ?? {} }
        if (succeeded) {
          modeStats[config.mode] = (modeStats[config.mode] ?? 0) + 1
        }

        const difficultyStats = { ...state.difficultyStats ?? {} }
        if (succeeded) {
          difficultyStats[config.difficulty] = (difficultyStats[config.difficulty] ?? 0) + 1
        }

        const newBadges = checkBadges(result, config, {
          testsCompleted,
          streak: streakUpdate.streak,
          badges: state.badges,
          totalXP: newTotalXP,
          modeStats,
          difficultyStats,
        }, succeeded)

        const badgeMap = new Map(state.badges.map((b) => [b.id, b]))
        // Sync description updates for existing badges
        for (const def of ALL_BADGES) {
          const active = badgeMap.get(def.id)
          if (active) {
            active.name = def.name
            active.description = def.description
          } else {
            badgeMap.set(def.id, { ...def })
          }
        }
        for (const b of newBadges) {
          const active = badgeMap.get(b.id)!
          active.unlockedAt = b.unlockedAt
        }

        set({
          totalXP: newTotalXP,
          level: computeLevel(newTotalXP),
          streak: streakUpdate.streak,
          lastTestDate: streakUpdate.lastTestDate,
          testsCompleted,
          personalBests,
          badges: Array.from(badgeMap.values()),
          lastXpGained: xpGained,
          modeStats,
          difficultyStats,
        })

        return { xpGained, newBadges, isPersonalBest }
      },
    }),
    { name: 'kw-progress' },
  ),
)

export function recordMistypes(mistypeCounts: Record<string, number>, keystrokes: { expected: string; typed: string; isCorrect: boolean }[]): Record<string, number> {
  const next = { ...mistypeCounts }
  for (const k of keystrokes) {
    if (!k.isCorrect && k.typed.length === 1) {
      next[k.typed] = (next[k.typed] ?? 0) + 1
    }
  }
  return next
}

export { ALL_BADGES }
