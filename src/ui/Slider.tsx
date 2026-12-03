import { useId, type PointerEvent } from 'react'

interface SliderProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  lowLabel?: string
  highLabel?: string
}

/**
 * A 0–10 slider with a big thumb. Tapping anywhere on the track jumps there (iOS range inputs
 * only move from the thumb), and the native input keeps keyboard and VoiceOver support.
 */
export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max = 10,
  lowLabel,
  highLabel,
}: SliderProps) {
  const id = useId()
  const fill = `${((value - min) / (max - min)) * 100}%`

  const setFromPointer = (event: PointerEvent<HTMLInputElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0) return
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    const next = Math.round(min + ratio * (max - min))
    if (next !== value) onChange(next)
  }

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        <output htmlFor={id} className="text-2xl font-bold tabular-nums text-accent">
          {value}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        className="slider"
        style={{ '--fill': fill }}
        onChange={(event) => onChange(Number(event.target.value))}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          setFromPointer(event)
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) setFromPointer(event)
        }}
      />
      {lowLabel || highLabel ? (
        <div className="flex justify-between text-sm text-ink-muted" aria-hidden="true">
          <span>{lowLabel}</span>
          <span>{highLabel}</span>
        </div>
      ) : null}
    </div>
  )
}
