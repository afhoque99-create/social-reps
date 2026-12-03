// Minimal RFC 5545 calendar builder for reminders (Apple Calendar is the app's reminder system).
// Pure and DOM-free so build scripts can use it too.

export const CHICAGO = 'America/Chicago'

export type IcsStart =
  /** Same wall-clock time wherever the phone is (best for personal reminders). */
  | { kind: 'floating'; date: string; time: string }
  /** Pinned to Dallas time (best for real-world meetings). */
  | { kind: 'zoned'; tz: typeof CHICAGO; date: string; time: string }

export interface IcsEvent {
  uid: string
  title: string
  start: IcsStart
  durationMinutes: number
  description?: string
  location?: string
  url?: string
  /** Raw RRULE value, e.g. "FREQ=WEEKLY;BYDAY=SU". */
  rrule?: string
  /** Minutes before the start; 0 alerts at the start time. */
  alarmMinutesBefore?: number[]
}

export interface IcsOptions {
  calendarName?: string
  now?: Date
}

const CRLF = '\r\n'
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/
const TIME_PATTERN = /^(\d{2}):(\d{2})$/

// US Central rules (in force since 2007).
const CHICAGO_VTIMEZONE = [
  'BEGIN:VTIMEZONE',
  `TZID:${CHICAGO}`,
  `X-LIC-LOCATION:${CHICAGO}`,
  'BEGIN:DAYLIGHT',
  'TZOFFSETFROM:-0600',
  'TZOFFSETTO:-0500',
  'TZNAME:CDT',
  'DTSTART:19700308T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU',
  'END:DAYLIGHT',
  'BEGIN:STANDARD',
  'TZOFFSETFROM:-0500',
  'TZOFFSETTO:-0600',
  'TZNAME:CST',
  'DTSTART:19701101T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU',
  'END:STANDARD',
  'END:VTIMEZONE',
]

function pad(value: number, width = 2): string {
  return String(value).padStart(width, '0')
}

export function escapeText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

/** Folds a content line at 75 octets (UTF-8), never splitting a character. */
export function foldLine(line: string): string {
  const encoder = new TextEncoder()
  if (encoder.encode(line).length <= 75) return line
  const parts: string[] = []
  let current = ''
  let currentBytes = 0
  let limit = 75
  for (const char of line) {
    const bytes = encoder.encode(char).length
    if (currentBytes + bytes > limit) {
      parts.push(current)
      current = char
      currentBytes = bytes
      limit = 74 // Continuation lines start with one space.
    } else {
      current += char
      currentBytes += bytes
    }
  }
  parts.push(current)
  return parts.join(`${CRLF} `)
}

export function formatUtcStamp(date: Date): string {
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
  )
}

function parseLocal(date: string, time: string): number {
  const d = DATE_PATTERN.exec(date)
  const t = TIME_PATTERN.exec(time)
  if (!d || !t) throw new Error(`Invalid calendar date/time: ${date} ${time}`)
  // Date.UTC does plain wall-clock arithmetic, so daylight-saving shifts can't distort it.
  return Date.UTC(Number(d[1]), Number(d[2]) - 1, Number(d[3]), Number(t[1]), Number(t[2]))
}

function formatLocal(ms: number): string {
  const d = new Date(ms)
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00`
  )
}

function eventLines(event: IcsEvent, stamp: string): string[] {
  const startMs = parseLocal(event.start.date, event.start.time)
  const endMs = startMs + Math.max(1, event.durationMinutes) * 60_000
  const tz = event.start.kind === 'zoned' ? `;TZID=${event.start.tz}` : ''
  const lines = [
    'BEGIN:VEVENT',
    `UID:${event.uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART${tz}:${formatLocal(startMs)}`,
    `DTEND${tz}:${formatLocal(endMs)}`,
    `SUMMARY:${escapeText(event.title)}`,
  ]
  if (event.description) lines.push(`DESCRIPTION:${escapeText(event.description)}`)
  if (event.location) lines.push(`LOCATION:${escapeText(event.location)}`)
  if (event.url) lines.push(`URL:${event.url}`)
  if (event.rrule) lines.push(`RRULE:${event.rrule}`)
  for (const minutes of event.alarmMinutesBefore ?? []) {
    lines.push(
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeText(event.title)}`,
      `TRIGGER:${minutes === 0 ? 'PT0M' : `-PT${minutes}M`}`,
      'END:VALARM',
    )
  }
  lines.push('END:VEVENT')
  return lines
}

export function buildIcs(events: IcsEvent[], options: IcsOptions = {}): string {
  const stamp = formatUtcStamp(options.now ?? new Date())
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Social Reps//Social Reps//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ]
  if (options.calendarName) lines.push(`X-WR-CALNAME:${escapeText(options.calendarName)}`)
  if (events.some((event) => event.start.kind === 'zoned')) lines.push(...CHICAGO_VTIMEZONE)
  for (const event of events) lines.push(...eventLines(event, stamp))
  lines.push('END:VCALENDAR')
  return lines.map(foldLine).join(CRLF) + CRLF
}
