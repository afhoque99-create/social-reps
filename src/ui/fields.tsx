import { Minus, Plus } from 'lucide-react'
import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'

export const FIELD =
  'w-full rounded-xl border border-line bg-surface px-3 py-2.5 text-ink placeholder:text-ink-muted/80 focus-visible:border-accent'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }

export function TextField({ label, hint, className = '', ...props }: TextFieldProps) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      <input
        id={id}
        className={`${FIELD} tap`}
        aria-describedby={hint ? `${id}-hint` : undefined}
        {...props}
      />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }

export function TextArea({ label, className = '', rows = 2, ...props }: TextAreaProps) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      <textarea id={id} rows={rows} className={`${FIELD} resize-y`} {...props} />
    </div>
  )
}

interface ToggleProps {
  label: string
  description?: string
  checked: boolean
  onChange: (checked: boolean) => void
}

/** A switch-style checkbox row. */
export function Toggle({ label, description, checked, onChange }: ToggleProps) {
  const id = useId()
  return (
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="min-w-0 flex-1 cursor-pointer">
        <span className="block font-semibold">{label}</span>
        {description ? <span className="block text-sm text-ink-muted">{description}</span> : null}
      </label>
      <input
        id={id}
        type="checkbox"
        role="switch"
        aria-checked={checked}
        className="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </div>
  )
}

interface StepperProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}

/** − value + with big buttons, for small counts. */
export function Stepper({ label, value, onChange, min = 0, max = 99 }: StepperProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="min-w-0 flex-1 font-semibold">{label}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label={`Fewer: ${label}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="tap inline-flex items-center justify-center rounded-full border border-line bg-surface disabled:opacity-40"
        >
          <Minus aria-hidden="true" size={20} />
        </button>
        <output
          aria-live="polite"
          aria-label={`${label}: ${value}`}
          className="w-10 text-center text-xl font-bold tabular-nums"
        >
          {value}
        </output>
        <button
          type="button"
          aria-label={`More: ${label}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          className="tap inline-flex items-center justify-center rounded-full border border-line bg-surface disabled:opacity-40"
        >
          <Plus aria-hidden="true" size={20} />
        </button>
      </div>
    </div>
  )
}
