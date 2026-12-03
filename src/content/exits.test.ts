import { describe, expect, it } from 'vitest'
import { expectCleanText, expectValidItems } from '../test/content'
import { exitLines } from './exits'
import { EXIT_KINDS } from './schema'

describe('exit lines', () => {
  it('has 40+ valid, unique exits', () => {
    expect(exitLines.length).toBeGreaterThanOrEqual(40)
    expectValidItems(exitLines, 'exit', (exit) => exit.line)
    for (const exit of exitLines) {
      expectCleanText(exit.context, `${exit.id} context`)
      expectCleanText(exit.line, exit.id)
    }
  })

  it('covers every kind of exit', () => {
    for (const kind of EXIT_KINDS) {
      const count = exitLines.filter((exit) => exit.kind === kind).length
      expect(count, kind).toBeGreaterThanOrEqual(4)
    }
  })
})
