import { describe, expect, it } from 'vitest'
import { expectCleanText, expectQuestion, expectValidItems, wordCount } from '../test/content'
import { monologues } from './monologues'

describe('thread-spotting monologues', () => {
  it('has 60+ valid, unique monologues', () => {
    expect(monologues.length).toBeGreaterThanOrEqual(60)
    expectValidItems(monologues, 'mono', (monologue) => monologue.text)
  })

  it('keeps each monologue spoken-length with 3–5 threads', () => {
    for (const monologue of monologues) {
      expectCleanText(monologue.speaker, `${monologue.id} speaker`)
      expectCleanText(monologue.text, monologue.id)
      const words = wordCount(monologue.text)
      expect(words, `${monologue.id} has ${words} words`).toBeGreaterThanOrEqual(70)
      expect(words, `${monologue.id} has ${words} words`).toBeLessThanOrEqual(150)
      expect(monologue.threads.length, monologue.id).toBeGreaterThanOrEqual(3)
      expect(monologue.threads.length, monologue.id).toBeLessThanOrEqual(5)
    }
  })

  it('gives every thread 1–3 follow-up questions', () => {
    for (const monologue of monologues) {
      for (const [index, thread] of monologue.threads.entries()) {
        const where = `${monologue.id} thread ${index + 1}`
        expectCleanText(thread.thread, where)
        expect(thread.followUps.length, where).toBeGreaterThanOrEqual(1)
        expect(thread.followUps.length, where).toBeLessThanOrEqual(3)
        for (const followUp of thread.followUps) {
          expectCleanText(followUp, where)
          expectQuestion(followUp, where)
        }
      }
    }
  })
})
