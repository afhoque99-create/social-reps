import { describe, expect, it } from 'vitest'
import { expectCleanText, expectValidItems } from '../test/content'
import { TOPIC_CATEGORIES } from './schema'
import { topics60 } from './topics60'

describe('60-second talk topics', () => {
  it('has 300+ valid, unique topics', () => {
    expect(topics60.length).toBeGreaterThanOrEqual(300)
    expectValidItems(topics60, 'topic', (topic) => topic.text)
  })

  it('keeps every topic short and clean', () => {
    for (const topic of topics60) {
      expectCleanText(topic.text, topic.id)
      expect(topic.text.length, `${topic.id} is too long`).toBeLessThanOrEqual(120)
    }
  })

  it('covers every category', () => {
    for (const category of TOPIC_CATEGORIES) {
      const count = topics60.filter((topic) => topic.category === category).length
      expect(count, category).toBeGreaterThanOrEqual(12)
    }
  })

  it('mixes difficulties', () => {
    for (const difficulty of [1, 2, 3] as const) {
      const count = topics60.filter((topic) => topic.tags.difficulty === difficulty).length
      expect(count, `difficulty ${difficulty}`).toBeGreaterThanOrEqual(40)
    }
  })
})
