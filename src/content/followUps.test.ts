import { describe, expect, it } from 'vitest'
import { expectCleanText, expectQuestion, expectValidItems, normalized } from '../test/content'
import { builderStatements, followUpQuestions } from './followUps'
import { FOLLOW_UP_KINDS, FORD_AREAS } from './schema'

describe('follow-up questions', () => {
  it('has 150+ valid, unique questions', () => {
    expect(followUpQuestions.length).toBeGreaterThanOrEqual(150)
    expectValidItems(followUpQuestions, 'fu', (question) => question.text)
    for (const question of followUpQuestions) {
      expectCleanText(question.text, question.id)
      expectQuestion(question.text, question.id)
    }
  })

  it('covers every kind and every FORD area', () => {
    for (const kind of FOLLOW_UP_KINDS) {
      const count = followUpQuestions.filter((question) => question.kind === kind).length
      expect(count, kind).toBeGreaterThanOrEqual(8)
    }
    for (const area of FORD_AREAS) {
      const count = followUpQuestions.filter((question) => question.ford === area).length
      expect(count, area).toBeGreaterThanOrEqual(8)
    }
  })
})

describe('follow-up builder statements', () => {
  it('has 80+ valid, unique statements', () => {
    expect(builderStatements.length).toBeGreaterThanOrEqual(80)
    expectValidItems(builderStatements, 'fb', (statement) => statement.statement)
  })

  it('gives each statement 3–4 distinct example follow-ups', () => {
    for (const item of builderStatements) {
      expectCleanText(item.context, `${item.id} context`)
      expectCleanText(item.statement, item.id)
      expect(item.examples.length, item.id).toBeGreaterThanOrEqual(3)
      expect(item.examples.length, item.id).toBeLessThanOrEqual(4)
      expect(new Set(item.examples.map(normalized)).size, item.id).toBe(item.examples.length)
      for (const example of item.examples) {
        expectCleanText(example, item.id)
        expectQuestion(example, item.id)
      }
    }
  })

  it('has statements for every FORD area', () => {
    for (const area of FORD_AREAS) {
      const count = builderStatements.filter((item) => item.ford === area).length
      expect(count, area).toBeGreaterThanOrEqual(8)
    }
  })
})
