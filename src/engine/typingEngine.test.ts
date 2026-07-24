import { describe, expect, it } from 'vitest'
import { createInitialState, handleKeyInput } from './typingEngine'
import type { TestConfig } from './types'

const defaultConfig: TestConfig = {
  mode: 'quote',
  timeDuration: 30,
  wordCount: 10,
  punctuation: false,
  numbers: false,
  difficulty: 'normal',
  customText: '',
}

describe('Typing Engine Backspace & Correction', () => {
  it('starts at cursor 0 and handles normal character typing', () => {
    let state = createInitialState('hello', defaultConfig)
    expect(state.status).toBe('ready')
    expect(state.cursorIndex).toBe(0)

    state = handleKeyInput(state, 'h', defaultConfig)
    expect(state.status).toBe('active')
    expect(state.cursorIndex).toBe(1)
    expect(state.typedChars[0]).toEqual({ char: 'h', status: 'correct' })
  })

  it('handles incorrect key typing', () => {
    let state = createInitialState('hello', defaultConfig)
    state = handleKeyInput(state, 'x', defaultConfig) // should be 'h'
    expect(state.cursorIndex).toBe(1)
    expect(state.typedChars[0]).toEqual({ char: 'x', status: 'incorrect' })
    expect(state.currentWordHadError).toBe(true)
  })

  it('performs backspace to correct a mistake', () => {
    let state = createInitialState('hello', defaultConfig)
    state = handleKeyInput(state, 'h', defaultConfig) // correct
    state = handleKeyInput(state, 'x', defaultConfig) // incorrect 'e' -> 'x'
    expect(state.cursorIndex).toBe(2)
    expect(state.typedChars.length).toBe(2)
    expect(state.currentWordHadError).toBe(true)

    // Backspace
    state = handleKeyInput(state, 'Backspace', defaultConfig)
    expect(state.cursorIndex).toBe(1)
    expect(state.typedChars.length).toBe(1)
    expect(state.currentWordHadError).toBe(false) // corrected

    // Re-type correctly
    state = handleKeyInput(state, 'e', defaultConfig)
    expect(state.cursorIndex).toBe(2)
    expect(state.typedChars[1]).toEqual({ char: 'e', status: 'correct' })
    expect(state.currentWordHadError).toBe(false)
  })

  it('does nothing when backspacing at cursor 0', () => {
    let state = createInitialState('hello', defaultConfig)
    state = handleKeyInput(state, 'Backspace', defaultConfig)
    expect(state.cursorIndex).toBe(0)
    expect(state.typedChars.length).toBe(0)
  })

  it('allows backspacing extra characters typed at the end of the text', () => {
    const config: TestConfig = { ...defaultConfig, mode: 'time' }
    let state = createInitialState('hi', config)
    state = handleKeyInput(state, 'h', config)
    state = handleKeyInput(state, 'i', config)
    expect(state.cursorIndex).toBe(2)

    // Type extra key at the end
    state = handleKeyInput(state, 'p', config)
    expect(state.cursorIndex).toBe(2) // cursor index stays at end
    expect(state.typedChars.length).toBe(3)
    expect(state.typedChars[2]).toEqual({ char: 'p', status: 'extra' })

    // Backspace the extra key
    state = handleKeyInput(state, 'Backspace', config)
    expect(state.cursorIndex).toBe(2)
    expect(state.typedChars.length).toBe(2)
  })

  it('fails immediately on mistake in Master difficulty', () => {
    const config: TestConfig = { ...defaultConfig, difficulty: 'master' }
    let state = createInitialState('hello', config)
    state = handleKeyInput(state, 'x', config)
    expect(state.status).toBe('failed')
  })

  it('fails on word space check if there is an active error in Expert difficulty', () => {
    const config: TestConfig = { ...defaultConfig, difficulty: 'expert' }
    let state = createInitialState('hello world', config)
    state = handleKeyInput(state, 'h', config)
    state = handleKeyInput(state, 'x', config) // error
    state = handleKeyInput(state, 'l', config)
    state = handleKeyInput(state, 'l', config)
    state = handleKeyInput(state, 'o', config)

    // Press space while word has active error
    state = handleKeyInput(state, ' ', config)
    expect(state.status).toBe('failed')
  })

  it('does not fail in Expert difficulty if error is corrected before space', () => {
    const config: TestConfig = { ...defaultConfig, difficulty: 'expert' }
    let state = createInitialState('hello world', config)
    state = handleKeyInput(state, 'h', config)
    state = handleKeyInput(state, 'x', config) // error
    
    // Correct the error
    state = handleKeyInput(state, 'Backspace', config)
    state = handleKeyInput(state, 'e', config) // correct 'e'
    state = handleKeyInput(state, 'l', config)
    state = handleKeyInput(state, 'l', config)
    state = handleKeyInput(state, 'o', config)

    // Press space
    state = handleKeyInput(state, ' ', config)
    expect(state.status).not.toBe('failed')
    expect(state.cursorIndex).toBe(6) // typed 'hello '
  })

  it('performs Ctrl-Backspace to delete the current word', () => {
    let state = createInitialState('hello world example', defaultConfig)
    state = handleKeyInput(state, 'h', defaultConfig)
    state = handleKeyInput(state, 'e', defaultConfig)
    state = handleKeyInput(state, 'l', defaultConfig)
    state = handleKeyInput(state, 'l', defaultConfig)
    state = handleKeyInput(state, 'o', defaultConfig)
    state = handleKeyInput(state, ' ', defaultConfig) // typed "hello "
    expect(state.cursorIndex).toBe(6)

    state = handleKeyInput(state, 'w', defaultConfig)
    state = handleKeyInput(state, 'o', defaultConfig)
    state = handleKeyInput(state, 'r', defaultConfig)
    state = handleKeyInput(state, 'x', defaultConfig) // typed "hello worx" (cursor 10)
    expect(state.cursorIndex).toBe(10)

    // Ctrl-Backspace should delete "worx" back to space, updating cursor to 6
    state = handleKeyInput(state, 'Ctrl-Backspace', defaultConfig)
    expect(state.cursorIndex).toBe(6)
    expect(state.typedChars.length).toBe(6) // only "hello " remains
    expect(state.currentWordHadError).toBe(false)
  })

  it('performs Ctrl-Backspace to delete trailing extra characters first', () => {
    const config: TestConfig = { ...defaultConfig, mode: 'time' }
    let state = createInitialState('hi', config)
    state = handleKeyInput(state, 'h', config)
    state = handleKeyInput(state, 'i', config)
    state = handleKeyInput(state, 'x', config) // extra
    state = handleKeyInput(state, 'y', config) // extra
    expect(state.typedChars.length).toBe(4) // "hi" + 2 extras

    // First Ctrl-Backspace should delete the entire word "hixy", updating cursor to 0
    state = handleKeyInput(state, 'Ctrl-Backspace', config)
    expect(state.cursorIndex).toBe(0)
    expect(state.typedChars.length).toBe(0)
  })

  it('handles newline characters in code mode correctly', () => {
    const config: TestConfig = { ...defaultConfig, mode: 'code' }
    let state = createInitialState('a\nb', config)
    state = handleKeyInput(state, 'a', config)
    expect(state.cursorIndex).toBe(1)

    // Press Enter mapping to \n
    state = handleKeyInput(state, '\n', config)
    expect(state.cursorIndex).toBe(2)
    expect(state.typedChars[1]).toEqual({ char: '\n', status: 'correct' })
  })
})
