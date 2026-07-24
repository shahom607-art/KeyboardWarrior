import codeSnippets from '../data/codeSnippets.json'

let seed = Date.now()

export function setSeed(s: number): void {
  seed = s
}

function random(): number {
  seed = (seed * 16807 + 0) % 2147483647
  return (seed - 1) / 2147483646
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const PUNCTUATION = ['.', ',', '?', '!']

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1)
}

function maybeAddNumber(numbers: boolean): string | null {
  if (!numbers || random() > 0.08) return null
  return String(Math.floor(random() * 10000))
}

function applyPunctuation(words: string[], punctuation: boolean): string {
  if (!punctuation) return words.join(' ')

  const result: string[] = []
  let capitalizeNext = true

  for (let i = 0; i < words.length; i++) {
    let word = words[i]
    if (capitalizeNext) {
      word = capitalize(word)
      capitalizeNext = false
    }
    result.push(word)

    if (i < words.length - 1 && random() < 0.15) {
      const punct = PUNCTUATION[Math.floor(random() * PUNCTUATION.length)]
      result[result.length - 1] += punct
      capitalizeNext = true
    }
  }

  return result.join(' ')
}

export function generateWords(
  wordList: string[],
  count: number,
  options: { punctuation: boolean; numbers: boolean; poolSize?: number },
): string {
  const pool = options.poolSize ?? wordList.length
  const source = wordList.slice(0, Math.min(pool, wordList.length))
  const picked: string[] = []

  for (let i = 0; i < count; i++) {
    const num = maybeAddNumber(options.numbers)
    if (num) {
      picked.push(num)
    } else {
      picked.push(source[Math.floor(random() * source.length)])
    }
  }

  return applyPunctuation(picked, options.punctuation)
}

export function pickRandomQuote(
  quotes: { id: string; text: string; author: string }[],
): { text: string; author: string } {
  const q = quotes[Math.floor(random() * quotes.length)]
  return { text: q.text, author: q.author }
}

export function generateNumbersOnly(count: number): string {
  const result: string[] = []
  for (let i = 0; i < count; i++) {
    const len = Math.floor(random() * 5) + 1
    let numStr = ''
    for (let j = 0; j < len; j++) {
      numStr += Math.floor(random() * 10)
    }
    result.push(numStr)
  }
  return result.join(' ')
}

export function generateCapitalCase(wordList: string[], count: number): string {
  const picked: string[] = []
  const cleanWords = wordList.filter((w) => /^[a-zA-Z]+$/.test(w))
  const source = cleanWords.length > 0 ? cleanWords : ['hello', 'world', 'keyboard', 'warrior']
  
  for (let i = 0; i < count; i++) {
    picked.push(source[Math.floor(random() * source.length)])
  }
  
  const wordsStr = picked.join(' ')
  let result = ''
  let isUpper = false
  for (let i = 0; i < wordsStr.length; i++) {
    const char = wordsStr[i]
    if (char === ' ') {
      result += ' '
    } else {
      result += isUpper ? char.toUpperCase() : char.toLowerCase()
      isUpper = !isUpper
    }
  }
  return result
}

export function pickRandomCodeSnippet(): { text: string; language: string; title: string } {
  const snippet = codeSnippets[Math.floor(random() * codeSnippets.length)]
  return {
    text: snippet.text,
    language: snippet.language,
    title: `${snippet.language.toUpperCase()}: ${snippet.title}`
  }
}

export function generateGibberish(count: number): string {
  const result: string[] = []
  const chars = 'abcdefghijklmnopqrstuvwxyz'
  for (let i = 0; i < count; i++) {
    const len = Math.floor(random() * 6) + 3
    let word = ''
    for (let j = 0; j < len; j++) {
      word += chars[Math.floor(random() * chars.length)]
    }
    result.push(word)
  }
  return result.join(' ')
}

export { shuffle, random }
