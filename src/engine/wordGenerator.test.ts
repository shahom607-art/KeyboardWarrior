import { describe, expect, it } from 'vitest'
import { generateNumbersOnly, generateCapitalCase, pickRandomCodeSnippet, setSeed } from './wordGenerator'

describe('Custom Practice Generators', () => {
  it('generates numbers-only sequences of digits', () => {
    setSeed(12345)
    const numText = generateNumbersOnly(10)
    expect(numText).toBeDefined()
    expect(/^[0-9 ]+$/.test(numText)).toBe(true)
    const parts = numText.split(' ')
    expect(parts.length).toBe(10)
  })

  it('generates capital case practice with alternating capital and lowercase letters', () => {
    setSeed(12345)
    const list = ['hello', 'world']
    const text = generateCapitalCase(list, 5)
    expect(text).toBeDefined()
    expect(/^[a-zA-Z ]+$/.test(text)).toBe(true)
    
    let isUpper = false
    for (let i = 0; i < text.length; i++) {
      const char = text[i]
      if (char !== ' ') {
        const expectedUpper = isUpper
        expect(char === char.toUpperCase()).toBe(expectedUpper)
        isUpper = !isUpper
      }
    }
  })

  it('picks random code snippets from the database', () => {
    setSeed(12345)
    const snippet = pickRandomCodeSnippet()
    expect(snippet).toBeDefined()
    expect(snippet.text).toBeDefined()
    expect(snippet.language).toBeDefined()
    expect(snippet.title).toBeDefined()
  })
})
