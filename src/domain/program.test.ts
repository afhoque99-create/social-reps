import { describe, expect, it } from 'vitest'
import { monthForWeek, monthRange, programPosition, programWeek, weekRange } from './program'

describe('program week', () => {
  it('starts at Week 1 on the start date and moves every 7 days', () => {
    expect(programWeek('2026-12-03', '2026-12-03')).toBe(1)
    expect(programWeek('2026-12-03', '2026-12-09')).toBe(1)
    expect(programWeek('2026-12-03', '2026-12-10')).toBe(2)
    expect(programWeek('2026-12-03', '2027-05-27')).toBe(26)
  })

  it('treats days before the start as Week 1', () => {
    expect(programWeek('2026-12-07', '2026-12-03')).toBe(1)
    expect(programPosition('2026-12-07', '2026-12-03').daysUntilStart).toBe(4)
  })

  it('repeats a week with the offset, never going below Week 1', () => {
    expect(programWeek('2026-12-03', '2026-12-31', 1)).toBe(4)
    expect(programWeek('2026-12-03', '2026-12-03', 3)).toBe(1)
  })
})

describe('months', () => {
  it('maps weeks to the six months of Appendix A', () => {
    const months = [1, 4, 5, 8, 9, 13, 14, 17, 18, 22, 23, 26].map(monthForWeek)
    expect(months).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6])
    expect(monthForWeek(30)).toBe(6)
  })

  it('flags the last week of each month and graduation', () => {
    expect(programPosition('2026-12-03', '2026-12-24').isLastWeekOfMonth).toBe(true)
    expect(programPosition('2026-12-03', '2026-12-17').isLastWeekOfMonth).toBe(false)
    expect(programPosition('2026-12-03', '2027-06-03').graduated).toBe(true)
  })
})

describe('ranges', () => {
  it('gives the days of a week and a month', () => {
    expect(weekRange('2026-12-03', 2)).toEqual({ from: '2026-12-10', to: '2026-12-16' })
    expect(weekRange('2026-12-03', 2, 1)).toEqual({ from: '2026-12-17', to: '2026-12-23' })
    expect(monthRange('2026-12-03', 1)).toEqual({ from: '2026-12-03', to: '2026-12-30' })
    expect(monthRange('2026-12-03', 2)).toEqual({ from: '2026-12-31', to: '2027-01-27' })
  })
})
