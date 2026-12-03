import { expect } from 'vitest'
import { DIFFICULTIES, MONTHS, SKILLS, type ContentItem } from '../content/schema'

/** Lowercase, letters and digits only: catches near-duplicates that differ in punctuation. */
export function normalized(text: string): string {
  return text
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length
}

interface TextRules {
  /** Allow the {name} placeholder (the user’s own name). Off by default. */
  allowName?: boolean
}

/** Mechanics from STYLE.md that apply to every piece of text. */
export function expectCleanText(text: string, where: string, rules: TextRules = {}): void {
  expect(text.trim(), `${where}: empty`).not.toBe('')
  expect(text, `${where}: leading or trailing space`).toBe(text.trim())
  expect(text, `${where}: double space`).not.toMatch(/ {2}/)
  expect(text, `${where}: straight quote (use ’ “ ”)`).not.toMatch(/['"]/)
  const placeholders = text.match(/\{[^}]*\}/g) ?? []
  const allowed = rules.allowName ? ['{name}'] : []
  for (const placeholder of placeholders) {
    expect(allowed, `${where}: unexpected placeholder ${placeholder}`).toContain(placeholder)
  }
}

export function expectQuestion(text: string, where: string): void {
  expect(text, `${where}: a question should end with ?`).toMatch(/\?[”’)]?$/)
}

/** Ids, tags and duplicate checks shared by every bank. */
export function expectValidItems<T extends ContentItem>(
  items: readonly T[],
  prefix: string,
  textOf: (item: T) => string,
): void {
  const ids = new Set<string>()
  const texts = new Map<string, string>()
  const idPattern = new RegExp(`^${prefix}-\\d{2,4}$`)

  for (const item of items) {
    expect(item.id, `bad id ${item.id}`).toMatch(idPattern)
    expect(ids.has(item.id), `duplicate id ${item.id}`).toBe(false)
    ids.add(item.id)

    const { months, skills, difficulty } = item.tags
    expect(months.length, `${item.id}: needs at least one month`).toBeGreaterThan(0)
    expect(new Set(months).size, `${item.id}: repeated month`).toBe(months.length)
    for (const month of months) expect(MONTHS, `${item.id}: month ${month}`).toContain(month)
    expect(skills.length, `${item.id}: needs at least one skill`).toBeGreaterThan(0)
    expect(new Set(skills).size, `${item.id}: repeated skill`).toBe(skills.length)
    for (const skill of skills) expect(SKILLS, `${item.id}: skill ${skill}`).toContain(skill)
    expect(DIFFICULTIES, `${item.id}: difficulty`).toContain(difficulty)

    const key = normalized(textOf(item))
    const seen = texts.get(key)
    expect(seen, `${item.id} duplicates ${seen ?? ''}`).toBeUndefined()
    texts.set(key, item.id)
  }
}
