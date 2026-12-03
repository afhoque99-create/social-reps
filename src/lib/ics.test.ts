import { describe, expect, it } from 'vitest'
import { buildIcs, escapeText, foldLine, formatUtcStamp, type IcsEvent } from './ics'

const NOW = new Date('2026-12-02T18:30:00Z')

const drill: IcsEvent = {
  uid: 'daily-drill@social-reps',
  title: 'Social Reps: daily drill',
  start: { kind: 'floating', date: '2026-12-03', time: '19:00' },
  durationMinutes: 15,
  rrule: 'FREQ=DAILY',
  alarmMinutesBefore: [0, 10],
}

describe('buildIcs', () => {
  it('uses CRLF line endings throughout and ends with CRLF', () => {
    const ics = buildIcs([drill], { now: NOW })
    expect(ics.endsWith('\r\n')).toBe(true)
    expect(ics.replace(/\r\n/g, '')).not.toMatch(/[\r\n]/)
  })

  it('writes floating times without a time zone', () => {
    const ics = buildIcs([drill], { now: NOW })
    expect(ics).toContain('DTSTART:20261203T190000\r\n')
    expect(ics).toContain('DTEND:20261203T191500\r\n')
    expect(ics).not.toContain('VTIMEZONE')
    expect(ics).toContain('DTSTAMP:20261202T183000Z')
  })

  it('pins zoned events to America/Chicago and includes the time zone definition', () => {
    const meeting: IcsEvent = {
      ...drill,
      uid: 'toastmasters@social-reps',
      start: { kind: 'zoned', tz: 'America/Chicago', date: '2026-12-08', time: '18:45' },
      durationMinutes: 90,
      rrule: 'FREQ=MONTHLY;BYDAY=1TU,2TU,4TU,5TU',
    }
    const ics = buildIcs([meeting], { now: NOW })
    expect(ics).toContain('BEGIN:VTIMEZONE\r\nTZID:America/Chicago')
    expect(ics).toContain('DTSTART;TZID=America/Chicago:20261208T184500')
    expect(ics).toContain('DTEND;TZID=America/Chicago:20261208T201500')
    expect(ics).toContain('RRULE:FREQ=MONTHLY;BYDAY=1TU,2TU,4TU,5TU')
  })

  it('rolls the end time over midnight', () => {
    const late: IcsEvent = {
      ...drill,
      start: { kind: 'floating', date: '2026-12-31', time: '23:50' },
    }
    expect(buildIcs([late], { now: NOW })).toContain('DTEND:20270101T000500')
  })

  it('adds one display alarm per offset', () => {
    const ics = buildIcs([drill], { now: NOW })
    expect(ics.match(/BEGIN:VALARM/g)).toHaveLength(2)
    expect(ics).toContain('TRIGGER:PT0M')
    expect(ics).toContain('TRIGGER:-PT10M')
    expect(ics).toContain('ACTION:DISPLAY')
  })

  it('rejects malformed dates', () => {
    const bad: IcsEvent = { ...drill, start: { kind: 'floating', date: '12/3/2026', time: '7pm' } }
    expect(() => buildIcs([bad], { now: NOW })).toThrow(/Invalid calendar date/)
  })
})

describe('escapeText', () => {
  it('escapes the characters RFC 5545 reserves', () => {
    expect(escapeText('Hi, all; back\\slash\nnext')).toBe('Hi\\, all\\; back\\\\slash\\nnext')
  })
})

describe('foldLine', () => {
  it('leaves short lines alone', () => {
    expect(foldLine('SUMMARY:Short')).toBe('SUMMARY:Short')
  })

  it('folds long lines to at most 75 octets without splitting characters', () => {
    const line = `DESCRIPTION:${'Talk for 60 seconds — anyway, keep going. '.repeat(6)}`
    const folded = foldLine(line)
    const encoder = new TextEncoder()
    for (const part of folded.split('\r\n')) {
      expect(encoder.encode(part).length).toBeLessThanOrEqual(75)
    }
    expect(folded.split('\r\n ').join('')).toBe(line)
  })
})

describe('formatUtcStamp', () => {
  it('formats a UTC timestamp', () => {
    expect(formatUtcStamp(new Date('2027-01-05T03:04:05Z'))).toBe('20270105T030405Z')
  })
})
