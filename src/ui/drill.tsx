import { Minus } from 'lucide-react'
import { formatClock } from '../hooks/useCountdown'

interface BigTimerProps {
  remainingMs: number
  totalMs: number
  label?: string
}

/** The drill clock: huge digits plus a thin bar that empties as time runs out. */
export function BigTimer({ remainingMs, totalMs, label = 'Time left' }: BigTimerProps) {
  const ratio = totalMs > 0 ? remainingMs / totalMs : 0
  return (
    <div className="text-center">
      <p className="sr-only">{label}</p>
      <p
        role="timer"
        aria-label={`${label}: ${formatClock(remainingMs)}`}
        className="text-[4.5rem] leading-none font-bold tabular-nums tracking-tight"
      >
        {formatClock(remainingMs)}
      </p>
      <div className="mx-auto mt-3 h-2 max-w-xs overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-200 ease-linear"
          style={{ width: `${Math.max(0, Math.min(1, ratio)) * 100}%` }}
        />
      </div>
    </div>
  )
}

interface TapCounterProps {
  label: string
  count: number
  onChange: (count: number) => void
}

/** A big tap target that counts up, with a small undo. Used for the Ah-Counter. */
export function TapCounter({ label, count, onChange }: TapCounterProps) {
  return (
    <div className="flex items-stretch gap-2">
      <button
        type="button"
        onClick={() => onChange(count + 1)}
        aria-label={`${label}: ${count}. Tap to add one.`}
        className="flex min-h-20 flex-1 flex-col items-center justify-center rounded-2xl border-2 border-accent bg-accent-soft px-3 py-2 active:scale-[0.98]"
      >
        <span className="text-3xl font-bold tabular-nums">{count}</span>
        <span className="text-sm font-semibold">{label}</span>
      </button>
      <button
        type="button"
        onClick={() => onChange(Math.max(0, count - 1))}
        disabled={count === 0}
        aria-label={`Undo one: ${label}`}
        className="tap inline-flex w-12 items-center justify-center rounded-2xl border border-line bg-surface disabled:opacity-40"
      >
        <Minus aria-hidden="true" size={20} />
      </button>
    </div>
  )
}

/** A thin progress bar with an accessible label. */
export function Meter({ value, label }: { value: number; label: string }) {
  const percent = Math.round(Math.max(0, Math.min(1, value)) * 100)
  return (
    <div>
      <progress className="meter" max={100} value={percent} aria-label={label}>
        {percent}%
      </progress>
    </div>
  )
}
