import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react'
import wordsRaw from '../data/words-10000.txt?raw'
import quotesData from '../data/quotes.json'
import type { Quote, TestConfig, TestResult } from '../engine/types'
import {
  buildTestResult,
  createInitialState,
  getLiveWpm,
  handleKeyInput,
  tickTimer,
  type TypingEngineState,
} from '../engine/typingEngine'
import { generateWords, pickRandomQuote, setSeed, generateNumbersOnly, generateCapitalCase, pickRandomCodeSnippet, generateGibberish } from '../engine/wordGenerator'
import { useProgressStore, recordMistypes } from '../store/progressStore'

const wordList = wordsRaw.trim().split('\n').filter(Boolean)
const quotes = quotesData as Quote[]

type View = 'test' | 'results' | 'progress'

interface HookState {
  engine: TypingEngineState
  config: TestConfig
  result: TestResult | null
  view: View
  isPersonalBest: boolean
  xpGained: number
  newBadges: { id: string; name: string }[]
}

type Action =
  | { type: 'INIT'; text: string; config: TestConfig; quoteAuthor?: string }
  | { type: 'KEY'; key: string }
  | { type: 'TICK' }
  | { type: 'FINISH'; result: TestResult; xpGained: number; isPersonalBest: boolean; newBadges: { id: string; name: string }[] }
  | { type: 'SET_VIEW'; view: View }
  | { type: 'RESET' }

function reducer(state: HookState, action: Action): HookState {
  switch (action.type) {
    case 'INIT':
      return {
        ...state,
        engine: createInitialState(action.text, action.config, action.quoteAuthor),
        config: action.config,
        result: null,
        view: 'test',
        isPersonalBest: false,
        xpGained: 0,
        newBadges: [],
      }
    case 'KEY': {
      const next = handleKeyInput(state.engine, action.key, state.config)
      if (next.status === 'finished' || next.status === 'failed') {
        return { ...state, engine: next }
      }
      return { ...state, engine: next }
    }
    case 'TICK': {
      const next = tickTimer(state.engine)
      return { ...state, engine: next }
    }
    case 'FINISH':
      return {
        ...state,
        result: action.result,
        view: 'results',
        isPersonalBest: action.isPersonalBest,
        xpGained: action.xpGained,
        newBadges: action.newBadges,
      }
    case 'SET_VIEW':
      return { ...state, view: action.view }
    case 'RESET':
      return state
    default:
      return state
  }
}

function buildText(config: TestConfig): { text: string; quoteAuthor?: string } {
  setSeed(Date.now())
  switch (config.mode) {
    case 'time':
      return { text: generateWords(wordList, 200, { punctuation: config.punctuation, numbers: config.numbers }) }
    case 'words':
      return {
        text: generateWords(wordList, config.wordCount + 30, {
          punctuation: config.punctuation,
          numbers: config.numbers,
        }),
      }
    case 'quote': {
      const q = pickRandomQuote(quotes)
      return { text: q.text, quoteAuthor: q.author }
    }
    case 'numbers_only':
      return { text: generateNumbersOnly(100) }
    case 'capital_case':
      return { text: generateCapitalCase(wordList, 100) }
    case 'code': {
      const s = pickRandomCodeSnippet()
      return { text: s.text, quoteAuthor: s.title }
    }
    case 'gibberish':
      return { text: generateGibberish(100) }
    case 'zen':
      return { text: config.customText?.trim() || 'Type your own text in settings to begin practicing.' }
  }
}

export function useTypingTest(config: TestConfig) {
  const [state, dispatch] = useReducer(reducer, {
    engine: createInitialState('', config),
    config,
    result: null,
    view: 'test' as View,
    isPersonalBest: false,
    xpGained: 0,
    newBadges: [],
  })

  const inputRef = useRef<HTMLInputElement>(null)
  const finishedRef = useRef(false)
  const recordTest = useProgressStore((s) => s.recordTest)
  const mistypeCounts = useProgressStore((s) => s.mistypeCounts)
  const setMistypes = useProgressStore.setState

  const initTest = useCallback(() => {
    finishedRef.current = false
    const { text, quoteAuthor } = buildText(config)
    dispatch({ type: 'INIT', text, config, quoteAuthor })
    requestAnimationFrame(() => inputRef.current?.focus())
  }, [config])

  useEffect(() => {
    initTest()
  }, [initTest])

  // Timer tick for time mode
  useEffect(() => {
    if (state.engine.status !== 'active' || config.mode !== 'time') return
    const id = setInterval(() => dispatch({ type: 'TICK' }), 100)
    return () => clearInterval(id)
  }, [state.engine.status, config.mode])

  // Handle test completion
  useEffect(() => {
    const { engine } = state
    if (
      (engine.status === 'finished' || engine.status === 'failed') &&
      !finishedRef.current
    ) {
      finishedRef.current = true
      const succeeded = engine.status === 'finished'
      const result = buildTestResult(engine, config)
      const { xpGained, newBadges, isPersonalBest } = recordTest(result, config, succeeded)

      const updatedMistypes = recordMistypes(mistypeCounts, engine.keystrokes)
      setMistypes({ mistypeCounts: updatedMistypes })

      dispatch({
        type: 'FINISH',
        result,
        xpGained,
        isPersonalBest,
        newBadges,
      })
    }
  }, [state.engine.status, state, config, recordTest, mistypeCounts, setMistypes])

  const handleInput = useCallback(
    (e: React.FormEvent<HTMLInputElement>) => {
      const value = e.currentTarget.value
      if (!value) return
      const key = value.slice(-1)
      e.currentTarget.value = ''
      dispatch({ type: 'KEY', key })
    },
    [],
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Backspace') {
        if (e.ctrlKey || e.metaKey) {
          dispatch({ type: 'KEY', key: 'Ctrl-Backspace' })
        } else {
          dispatch({ type: 'KEY', key: 'Backspace' })
        }
      } else if (e.key === 'Enter') {
        dispatch({ type: 'KEY', key: '\n' })
      }
    },
    [],
  )

  const liveWpm = useMemo(() => getLiveWpm(state.engine), [state.engine])

  const restart = useCallback(() => {
    initTest()
  }, [initTest])

  const nextTest = useCallback(() => {
    initTest()
  }, [initTest])

  return {
    state,
    inputRef,
    liveWpm,
    handleInput,
    handleKeyDown,
    restart,
    nextTest,
    initTest,
    dispatch,
  }
}
