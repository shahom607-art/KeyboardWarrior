import { memo, useEffect, useRef } from 'react'
import type { TypingEngineState } from '../engine/typingEngine'

interface WordStreamProps {
  engine: TypingEngineState
}

function getCharStatus(
  index: number,
  cursorIndex: number,
  typedChars: { status: string }[],
): 'pending' | 'correct' | 'incorrect' {
  if (index >= cursorIndex) return 'pending'
  const typed = typedChars[index]
  if (!typed) return 'pending'
  return typed.status === 'correct' ? 'correct' : 'incorrect'
}

export const WordStream = memo(function WordStream({ engine }: WordStreamProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const caretRef = useRef<HTMLSpanElement>(null)
  const { text, cursorIndex, typedChars } = engine

  useEffect(() => {
    caretRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })
  }, [cursorIndex])

  const words = text.split(/(\s+)/)

  let charIndex = 0

  return (
    <div
      ref={containerRef}
      className="word-stream relative mx-auto max-w-4xl px-4 font-mono text-2xl leading-relaxed select-none md:text-3xl"
      aria-label="Typing test text"
    >
      {words.map((segment, wi) => {
        if (/^\s+$/.test(segment)) {
          const chars = segment.split('').map((char) => {
            const idx = charIndex++
            const status = getCharStatus(idx, cursorIndex, typedChars)
            const isCaret = idx === cursorIndex
            return (
              <span
                key={idx}
                ref={isCaret ? caretRef : undefined}
                className={`char char-${status} ${isCaret ? 'caret-here' : ''}`}
              >
                {char === '\n' ? '↵\n' : char}
                {isCaret && <span className="caret" aria-hidden="true" />}
              </span>
            )
          })
          return <span key={`ws-${wi}`}>{chars}</span>
        }

        const wordChars = segment.split('').map((char) => {
          const idx = charIndex++
          const status = getCharStatus(idx, cursorIndex, typedChars)
          const isCaret = idx === cursorIndex
          return (
            <span
              key={idx}
              ref={isCaret ? caretRef : undefined}
              className={`char char-${status} ${isCaret ? 'caret-here' : ''}`}
            >
              {char}
              {isCaret && <span className="caret" aria-hidden="true" />}
            </span>
          )
        })
        return (
          <span key={`w-${wi}`} className="word inline">
            {wordChars}
          </span>
        )
      })}
      {engine.quoteAuthor && (
        <span className="italic text-lg md:text-xl text-[var(--text-dim)] ml-3 inline-block font-sans select-none">
          — {engine.quoteAuthor}
        </span>
      )}
    </div>
  )
})
