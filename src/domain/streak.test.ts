import { describe, expect, it } from 'vitest'
import { computeStreak } from './streak'

const TODAY = '2026-12-10'

function streak(...days: string[]) {
  return computeStreak(new Set(days), TODAY)
}

describe('never miss twice', () => {
  it('starts empty', () => {
    expect(streak()).toEqual({ count: 0, status: 'new' })
  })

  it('counts consecutive active days, including today', () => {
    expect(streak('2026-12-08', '2026-12-09', '2026-12-10')).toEqual({
      count: 3,
      status: 'done-today',
    })
  })

  it('does not count today as a miss while the day is still open', () => {
    expect(streak('2026-12-08', '2026-12-09')).toEqual({ count: 2, status: 'on-track' })
  })

  it('survives one missed day', () => {
    expect(streak('2026-12-06', '2026-12-07', '2026-12-09', '2026-12-10')).toEqual({
      count: 4,
      status: 'done-today',
    })
    expect(streak('2026-12-07', '2026-12-08')).toEqual({ count: 2, status: 'keep-alive' })
  })

  it('resets after two missed days in a row', () => {
    expect(streak('2026-12-05', '2026-12-06', '2026-12-07')).toEqual({
      count: 0,
      status: 'fresh-start',
    })
    expect(streak('2026-12-04', '2026-12-05', '2026-12-08', '2026-12-10')).toEqual({
      count: 2,
      status: 'done-today',
    })
  })

  it('allows alternating misses indefinitely', () => {
    expect(streak('2026-12-02', '2026-12-04', '2026-12-06', '2026-12-08', '2026-12-10').count).toBe(
      5,
    )
  })
})
