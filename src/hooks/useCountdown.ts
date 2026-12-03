import { useCallback, useEffect, useState } from 'react'

export interface Countdown {
  running: boolean
  finished: boolean
  elapsedMs: number
  remainingMs: number
  start: () => void
  stop: () => void
  reset: () => void
}

/**
 * A countdown based on the wall clock, not on ticks, so it stays right when the app is
 * backgrounded or the phone throttles timers.
 */
export function useCountdown(durationMs: number): Countdown {
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [stoppedAt, setStoppedAt] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())

  const running = startedAt !== null && stoppedAt === null

  useEffect(() => {
    if (!running) return undefined
    const update = () => setNow(Date.now())
    const timer = setInterval(update, 200)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [running])

  const elapsedMs = startedAt === null ? 0 : Math.max(0, (stoppedAt ?? now) - startedAt)
  const remainingMs = Math.max(0, durationMs - elapsedMs)

  const start = useCallback(() => {
    const time = Date.now()
    setStartedAt(time)
    setStoppedAt(null)
    setNow(time)
  }, [])
  const stop = useCallback(() => setStoppedAt((current) => current ?? Date.now()), [])
  const reset = useCallback(() => {
    setStartedAt(null)
    setStoppedAt(null)
  }, [])

  return {
    running,
    finished: startedAt !== null && remainingMs === 0,
    elapsedMs,
    remainingMs,
    start,
    stop,
    reset,
  }
}

export function formatClock(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
