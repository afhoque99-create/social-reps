// Days are "YYYY-MM-DD" strings: the unit for streaks, weeks and logs. Calendar math runs in
// UTC on those strings, so daylight-saving changes never shift a day.

export type Day = string

const DAY_MS = 86_400_000

/** The day rolls over at 4 am, so a late-night rep counts for the day you're still in. */
export const DEFAULT_DAY_START_HOUR = 4

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

function parts(day: Day): [number, number, number] {
  const [year = Number.NaN, month = Number.NaN, date = Number.NaN] = day.split('-').map(Number)
  return [year, month, date]
}

function toUtc(day: Day): number {
  const [year, month, date] = parts(day)
  return Date.UTC(year, month - 1, date)
}

function fromUtc(ms: number): Day {
  const date = new Date(ms)
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`
}

export function isDay(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, date] = parts(value)
  const check = new Date(Date.UTC(year, month - 1, date))
  return (
    check.getUTCFullYear() === year &&
    check.getUTCMonth() === month - 1 &&
    check.getUTCDate() === date
  )
}

/** The local calendar date of a moment. */
export function calendarDay(moment: Date | number): Day {
  const date = new Date(moment)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/** The day a moment counts toward: before the start hour it still belongs to the day before. */
export function logicalDay(
  moment: Date | number = Date.now(),
  dayStartHour = DEFAULT_DAY_START_HOUR,
): Day {
  const date = new Date(moment)
  if (date.getHours() < dayStartHour) date.setDate(date.getDate() - 1)
  return calendarDay(date)
}

export function addDays(day: Day, amount: number): Day {
  return fromUtc(toUtc(day) + amount * DAY_MS)
}

/** Whole days from `from` to `to`; positive when `to` is later. */
export function daysBetween(from: Day, to: Day): number {
  return Math.round((toUtc(to) - toUtc(from)) / DAY_MS)
}

/** 0 = Sunday … 6 = Saturday. */
export function weekdayOf(day: Day): number {
  return new Date(toUtc(day)).getUTCDay()
}

export function dayOfMonth(day: Day): number {
  return parts(day)[2]
}

export function daysInMonth(day: Day): number {
  const [year, month] = parts(day)
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

/** Every day from `from` to `to`, inclusive. */
export function dayRange(from: Day, to: Day): Day[] {
  const length = daysBetween(from, to) + 1
  return Array.from({ length: Math.max(0, length) }, (_, index) => addDays(from, index))
}

const formatters = new Map<string, Intl.DateTimeFormat>()

/** Formats a day for display, such as "Thu, Dec 3". */
export function formatDay(
  day: Day,
  options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' },
): string {
  const key = JSON.stringify(options)
  let formatter = formatters.get(key)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(undefined, { ...options, timeZone: 'UTC' })
    formatters.set(key, formatter)
  }
  return formatter.format(toUtc(day))
}

/** "18:30" → "6:30 pm". */
export function formatTime(time: string): string {
  const [hours = 0, minutes = 0] = time.split(':').map(Number)
  const suffix = hours < 12 ? 'am' : 'pm'
  const hour12 = hours % 12 === 0 ? 12 : hours % 12
  return minutes === 0 ? `${hour12} ${suffix}` : `${hour12}:${pad(minutes)} ${suffix}`
}
