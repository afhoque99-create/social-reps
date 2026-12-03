import { describe, expect, it } from 'vitest'
import type { ContentItem } from '../content/schema'
import { isDue, review } from './leitner'
import { shouldShowResearchCard, shouldSuggestTherapist } from './nudges'
import { pickNext, remember } from './rotation'
import { levelFor, levelStart, repXp } from './xp'

describe('XP and levels', () => {
  it('pays more for higher rungs', () => {
    expect([1, 2, 3, 4, undefined].map(repXp)).toEqual([15, 25, 40, 60, 15])
  })

  it('starts level n at 50·n·(n−1) XP', () => {
    expect([1, 2, 3, 4].map(levelStart)).toEqual([0, 100, 300, 600])
    expect(levelFor(0)).toEqual({ level: 1, into: 0, span: 100 })
    expect(levelFor(99).level).toBe(1)
    expect(levelFor(100)).toEqual({ level: 2, into: 0, span: 200 })
    expect(levelFor(650)).toEqual({ level: 4, into: 50, span: 400 })
  })
})

function item(id: string, months: ContentItem['tags']['months'], difficulty: 1 | 2 | 3 = 1) {
  return { id, tags: { months, skills: ['headline' as const], difficulty } }
}

describe('prompt rotation', () => {
  const bank = [item('a', [1]), item('b', [1]), item('c', [2]), item('d', [2], 3)]

  it('never repeats the last prompt', () => {
    for (let index = 0; index < 20; index += 1) {
      const pick = pickNext([item('a', [1]), item('b', [1])], {
        recent: ['a'],
        random: Math.random,
      })
      expect(pick?.id).toBe('b')
    }
  })

  it('prefers prompts for the current month and skips recent ones', () => {
    const pick = pickNext(bank, { recent: ['c'], month: 2, random: () => 0 })
    expect(pick?.id).toBe('d')
  })

  it('respects a difficulty cap when it can', () => {
    expect(pickNext(bank, { recent: [], month: 2, maxDifficulty: 1, random: () => 0.99 })?.id).toBe(
      'c',
    )
  })

  it('falls back when every prompt is recent', () => {
    expect(pickNext([item('a', [1])], { recent: ['a'] })?.id).toBe('a')
    expect(pickNext([], { recent: [] })).toBeUndefined()
  })

  it('keeps a short history without repeats', () => {
    expect(remember(['b', 'a'], 'a', 2)).toEqual(['a', 'b'])
    expect(remember(['b', 'c'], 'a', 2)).toEqual(['a', 'b'])
  })
})

describe('nudges', () => {
  it('shows a research card on the first rep, every 4th, or when nerves stay high', () => {
    expect([1, 2, 3, 4, 8].map((count) => shouldShowResearchCard(count, 2))).toEqual([
      true,
      false,
      false,
      true,
      true,
    ])
    expect(shouldShowResearchCard(3, 7)).toBe(true)
  })

  it('suggests a therapist only after two high-nerve weeks with enough reps', () => {
    const today = '2026-12-20'
    const high = [
      { day: '2026-12-08', nervesBefore: 9 },
      { day: '2026-12-10', nervesBefore: 8 },
      { day: '2026-12-15', nervesBefore: 8 },
      { day: '2026-12-19', nervesBefore: 9 },
    ]
    expect(shouldSuggestTherapist(high, today)).toBe(true)
    expect(shouldSuggestTherapist(high.slice(1), today)).toBe(false)
    expect(shouldSuggestTherapist([...high, { day: '2026-12-20', nervesBefore: 2 }], today)).toBe(
      false,
    )
    expect(shouldSuggestTherapist(high, today, '2026-12-01')).toBe(false)
    expect(shouldSuggestTherapist(high, today, '2026-11-01')).toBe(true)
  })
})

describe('Leitner boxes', () => {
  it('moves cards up on a hit and back to box 1 on a miss', () => {
    expect(review({ box: 1, due: '2026-12-01' }, true, '2026-12-01')).toEqual({
      box: 2,
      due: '2026-12-03',
    })
    expect(review({ box: 5, due: '2026-12-01' }, true, '2026-12-01').box).toBe(5)
    expect(review({ box: 4, due: '2026-12-01' }, false, '2026-12-01')).toEqual({
      box: 1,
      due: '2026-12-02',
    })
    expect(isDue({ box: 2, due: '2026-12-03' }, '2026-12-02')).toBe(false)
  })
})
