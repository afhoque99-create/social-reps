import { describe, expect, it } from 'vitest'
import { defaultRungs } from '../content/ladder'
import { currentRung, meetsClearRule, rungStats, suggestRung, tierForOrder } from './ladder'

const rungs = defaultRungs()

function cleared(...orders: number[]) {
  return rungs.map((rung) => (orders.includes(rung.order) ? { ...rung, clearedAt: 1 } : rung))
}

describe('ladder clearing', () => {
  it('clears when the last three attempts started at nerves 3 or lower', () => {
    const reps = [
      { at: 1, nervesBefore: 8 },
      { at: 2, nervesBefore: 3 },
      { at: 3, nervesBefore: 2 },
      { at: 4, nervesBefore: 3 },
    ]
    const stats = rungStats(reps)
    expect(stats).toEqual({ attempts: 4, averageBefore: 4, recentBefore: [3, 2, 3] })
    expect(meetsClearRule(stats)).toBe(true)
  })

  it('needs three attempts and all of them low', () => {
    expect(
      meetsClearRule(
        rungStats([
          { at: 1, nervesBefore: 1 },
          { at: 2, nervesBefore: 2 },
        ]),
      ),
    ).toBe(false)
    const mixed = [
      { at: 1, nervesBefore: 2 },
      { at: 2, nervesBefore: 4 },
      { at: 3, nervesBefore: 1 },
    ]
    expect(meetsClearRule(rungStats(mixed))).toBe(false)
    expect(rungStats([])).toEqual({ attempts: 0, averageBefore: null, recentBefore: [] })
  })

  it('finds the lowest rung not yet cleared', () => {
    expect(currentRung(rungs)?.order).toBe(1)
    expect(currentRung(cleared(1, 2, 4))?.order).toBe(3)
    expect(currentRung(cleared(...rungs.map((rung) => rung.order)))).toBeUndefined()
  })
})

describe('tiers', () => {
  it('maps rungs to XP tiers, including custom slots between rungs', () => {
    expect([1, 4, 5, 8, 9, 11, 12, 14].map(tierForOrder)).toEqual([1, 1, 2, 2, 3, 3, 4, 4])
    expect(tierForOrder(4.5)).toBe(1)
    expect(tierForOrder(8.5)).toBe(2)
  })
})

describe('rung suggestions', () => {
  it('moves micro-interactions up the first four rungs', () => {
    expect(suggestRung({ type: 'micro', duration: 'lt1' }, rungs)?.order).toBe(1)
    expect(suggestRung({ type: 'micro', duration: 'lt1' }, cleared(1, 2))?.order).toBe(3)
    expect(suggestRung({ type: 'micro', duration: 'lt1' }, cleared(1, 2, 3, 4))?.order).toBe(4)
  })

  it('matches conversations by length and place', () => {
    expect(suggestRung({ type: 'conversation', duration: '1to2' }, rungs)?.order).toBe(5)
    expect(suggestRung({ type: 'conversation', duration: '10to20' }, rungs)?.order).toBe(8)
    expect(
      suggestRung({ type: 'conversation', duration: '2to5', where: 'group' }, cleared(6))?.order,
    ).toBe(7)
  })

  it('matches the bigger steps', () => {
    expect(suggestRung({ type: 'story', duration: '1to2' }, rungs)?.order).toBe(9)
    expect(suggestRung({ type: 'speech', duration: '1to2', where: 'group' }, rungs)?.order).toBe(10)
    expect(suggestRung({ type: 'speech', duration: '2to5' }, rungs)?.order).toBe(14)
    expect(suggestRung({ type: 'invite', duration: 'lt1' }, cleared(11))?.order).toBe(12)
    expect(suggestRung({ type: 'hangout', duration: '20plus', hosted: true }, rungs)?.order).toBe(
      13,
    )
  })
})
