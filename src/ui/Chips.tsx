import type { Choice } from './ChoiceGroup'

interface ToggleChipsProps<T extends string> {
  legend: string
  name: string
  values: readonly T[]
  options: readonly Choice<T>[]
  onChange: (values: T[]) => void
  /** Hide the legend visually (it stays available to VoiceOver). */
  hideLegend?: boolean
}

/** Multi-select chips built on native checkboxes. */
export function ToggleChips<T extends string>({
  legend,
  name,
  values,
  options,
  onChange,
  hideLegend = false,
}: ToggleChipsProps<T>) {
  return (
    <fieldset>
      <legend className={hideLegend ? 'sr-only' : 'mb-2 font-semibold'}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = values.includes(option.value)
          return (
            <label
              key={option.value}
              className={`tap inline-flex cursor-pointer items-center rounded-full border px-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-accent ${
                selected
                  ? 'border-accent bg-accent-soft font-semibold text-ink'
                  : 'border-line bg-surface text-ink'
              }`}
            >
              <input
                type="checkbox"
                className="sr-only"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() =>
                  onChange(
                    selected
                      ? values.filter((value) => value !== option.value)
                      : [...values, option.value],
                  )
                }
              />
              {option.label}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
