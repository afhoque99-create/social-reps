import { describe, expect, it } from 'vitest'
import { expectCleanText, expectValidItems, normalized } from '../test/content'
import { namePractice, openers } from './openers'
import { OPENER_KINDS } from './schema'

describe('openers', () => {
  it('has 100+ valid, unique openers', () => {
    expect(openers.length).toBeGreaterThanOrEqual(100)
    expectValidItems(openers, 'opener', (opener) => opener.line)
  })

  it('uses {name} in name-context openers only', () => {
    for (const opener of openers) {
      const isNameContext = opener.kind === 'name-context'
      expectCleanText(opener.situation, `${opener.id} situation`)
      expectCleanText(opener.line, opener.id, { allowName: isNameContext })
      expect(opener.line.includes('{name}'), `${opener.id} uses {name}`).toBe(isNameContext)
    }
  })

  it('covers every kind and many places', () => {
    for (const kind of OPENER_KINDS) {
      const count = openers.filter((opener) => opener.kind === kind).length
      expect(count, kind).toBeGreaterThanOrEqual(12)
    }
    expect(new Set(openers.map((opener) => opener.place)).size).toBeGreaterThanOrEqual(10)
  })
})

describe('name practice', () => {
  it('has 30+ valid scenarios', () => {
    expect(namePractice.length).toBeGreaterThanOrEqual(30)
    expectValidItems(namePractice, 'name', (item) => item.intro)
  })

  it('uses the other person’s name in every example', () => {
    for (const item of namePractice) {
      expectCleanText(item.situation, `${item.id} situation`)
      expectCleanText(item.intro, `${item.id} intro`)
      expectCleanText(item.memoryHook, `${item.id} memory hook`)
      expect(item.examples.length, item.id).toBeGreaterThanOrEqual(2)
      expect(item.examples.length, item.id).toBeLessThanOrEqual(3)
      expect(new Set(item.examples.map(normalized)).size, item.id).toBe(item.examples.length)
      const name = /^(\p{Lu}[\p{L}’-]+) → /u.exec(item.memoryHook)?.[1] ?? ''
      expect(name, `${item.id}: memory hook should start with “Name → ”`).not.toBe('')
      expect(item.intro, item.id).toContain(name)
      for (const example of item.examples) {
        expectCleanText(example, item.id)
        expect(example, `${item.id}: example should use ${name}`).toContain(name)
      }
    }
  })
})
