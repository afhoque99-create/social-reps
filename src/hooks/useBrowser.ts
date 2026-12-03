import { useEffect, useMemo, useState } from 'react'
import { DEFAULT_DAY_START_HOUR, logicalDay, type Day } from '../domain/dates'
import { keepScreenOn, type WakeLockHandle } from '../lib/wakeLock'

/** The current logical day; updates when the app returns to the foreground and every minute. */
export function useToday(dayStartHour = DEFAULT_DAY_START_HOUR): Day {
  const [day, setDay] = useState(() => logicalDay(Date.now(), dayStartHour))
  useEffect(() => {
    const update = () => setDay(logicalDay(Date.now(), dayStartHour))
    const timer = setInterval(update, 60_000)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [dayStartHour])
  return day
}

/** Keeps the screen on while `active` is true, where the Wake Lock API exists. */
export function useWakeLock(active: boolean): void {
  useEffect(() => {
    if (!active) return undefined
    let cancelled = false
    let handle: WakeLockHandle | null = null
    const acquire = async () => {
      handle = await keepScreenOn()
      if (cancelled) await handle?.release()
    }
    void acquire()
    return () => {
      cancelled = true
      void handle?.release()
    }
  }, [active])
}

/** An object URL for a Blob, revoked when the Blob changes or the component unmounts. */
export function useObjectUrl(blob: Blob | undefined): string | undefined {
  const url = useMemo(() => (blob ? URL.createObjectURL(blob) : undefined), [blob])
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url)
    },
    [url],
  )
  return url
}
