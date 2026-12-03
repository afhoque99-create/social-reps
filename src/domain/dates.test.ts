import { describe, expect, it } from 'vitest'
import { addDays, dayRange, daysBetween, formatTime, isDay, logicalDay, weekdayOf } from './dates'

describe('logical day', () => {
  it('counts the hours before 4 am toward the previous day', () => {
    expect(logicalDay(new Date(2026, 11, 3, 3, 59))).toBe('2026-12-02')
    expect(logicalDay(new Date(2026, 11, 3, 4, 0))).toBe('2026-12-03')
    expect(logicalDay(new Date(2026, 11, 3, 23, 30))).toBe('2026-12-03')
  })

  it('rolls back across a month and a year', () => {
    expect(logicalDay(new Date(2027, 0, 1, 1, 0))).toBe('2026-12-31')
  })

  it('respects a custom start hour', () => {
    expect(logicalDay(new Date(2026, 11, 3, 1, 0), 0)).toBe('2026-12-03')
  })
})

describe('day math', () => {
  it('adds days across month ends and leap years', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29')
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28')
  })

  it('counts whole days, even across daylight-saving changes', () => {
    expect(daysBetween('2026-03-07', '2026-03-09')).toBe(2)
    expect(daysBetween('2026-11-01', '2026-10-31')).toBe(-1)
  })

  it('knows the weekday', () => {
    expect(weekdayOf('2026-12-03')).toBe(4)
    expect(weekdayOf('2026-12-06')).toBe(0)
  })

  it('validates day strings', () => {
    expect(isDay('2026-02-28')).toBe(true)
    expect(isDay('2026-02-30')).toBe(false)
    expect(isDay('26-2-1')).toBe(false)
  })

  it('lists a range inclusively', () => {
    expect(dayRange('2026-12-30', '2027-01-01')).toEqual(['2026-12-30', '2026-12-31', '2027-01-01'])
    expect(dayRange('2026-12-02', '2026-12-01')).toEqual([])
  })

  it('formats times for people', () => {
    expect(formatTime('18:45')).toBe('6:45 pm')
    expect(formatTime('00:00')).toBe('12 am')
    expect(formatTime('12:30')).toBe('12:30 pm')
  })
})
