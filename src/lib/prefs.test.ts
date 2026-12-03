import { describe, expect, it } from 'vitest'
import { applyPrefs, DEFAULT_PREFS, getPrefs, initPrefs, parsePrefs, setPrefs } from './prefs'

describe('parsePrefs', () => {
  it('falls back to defaults for missing or corrupt data', () => {
    expect(parsePrefs(null)).toEqual(DEFAULT_PREFS)
    expect(parsePrefs('{not json')).toEqual(DEFAULT_PREFS)
    expect(parsePrefs('"dark"')).toEqual(DEFAULT_PREFS)
  })

  it('keeps valid values and replaces invalid ones', () => {
    expect(parsePrefs(JSON.stringify({ theme: 'dark', textSize: 'huge' }))).toEqual({
      theme: 'dark',
      textSize: 'system',
    })
  })
})

describe('applyPrefs', () => {
  it('sets data attributes for explicit choices and clears them for system', () => {
    const root = document.createElement('html')
    applyPrefs({ theme: 'dark', textSize: 'large' }, root)
    expect(root.dataset.theme).toBe('dark')
    expect(root.dataset.textSize).toBe('large')
    applyPrefs(DEFAULT_PREFS, root)
    expect(root.dataset.theme).toBeUndefined()
    expect(root.dataset.textSize).toBeUndefined()
  })

  it('keeps the status bar color in step with an explicit theme, then restores it', () => {
    document.head.innerHTML =
      '<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f6f5f1">'
    const meta = document.head.querySelector('meta')
    applyPrefs({ theme: 'dark', textSize: 'system' })
    expect(meta?.content).toBe('#101214')
    applyPrefs(DEFAULT_PREFS)
    expect(meta?.content).toBe('#f6f5f1')
  })
})

describe('prefs store', () => {
  it('persists changes and reloads them', () => {
    initPrefs()
    setPrefs({ textSize: 'xlarge' })
    expect(getPrefs().textSize).toBe('xlarge')
    initPrefs()
    expect(getPrefs()).toEqual({ theme: 'system', textSize: 'xlarge' })
  })
})
