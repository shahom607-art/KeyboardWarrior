interface LiveStatsProps {
  wpm: number
  timeRemainingMs: number | null
}

export function LiveStats({ wpm, timeRemainingMs }: LiveStatsProps) {
  const seconds =
    timeRemainingMs !== null ? Math.ceil(timeRemainingMs / 1000) : null

  return (
    <div className="live-stats flex items-center justify-center gap-6 text-base md:text-lg text-[var(--text-dim)]">
      <span className="text-[var(--accent)] font-bold text-lg md:text-xl">{Math.round(wpm)} wpm</span>
      {seconds !== null && (
        <span className="font-mono text-xl text-[var(--text)]">{seconds}</span>
      )}
    </div>
  )
}
