// Appearance preferences live in localStorage so they apply before the first paint.
// They are per-device conveniences, not records, and every access tolerates storage failures.

export const THEMES = ['system', 'light', 'dark'] as const
export const TEXT_SIZES = ['system', 'small', 'medium', 'large', 'xlarge'] as const

export type ThemePref = (typeof THEMES)[number]
export type TextSizePref = (typeof TEXT_SIZES)[number]

export interface Prefs {
  theme: ThemePref
  textSize: TextSizePref
}

export const DEFAULT_PREFS: Prefs = { theme: 'system', textSize: 'system' }

const STORAGE_KEY = 'social-reps:prefs'
const THEME_COLORS = { light: '#f6f5f1', dark: '#101214' } as const

function isOneOf<T extends string>(list: readonly T[], value: unknown): value is T {
  return list.some((item) => item === value)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function parsePrefs(raw: string | null): Prefs {
  if (!raw) return DEFAULT_PREFS
  try {
    const data: unknown = JSON.parse(raw)
    if (!isRecord(data)) return DEFAULT_PREFS
    return {
      theme: isOneOf(THEMES, data.theme) ? data.theme : DEFAULT_PREFS.theme,
      textSize: isOneOf(TEXT_SIZES, data.textSize) ? data.textSize : DEFAULT_PREFS.textSize,
    }
  } catch {
    return DEFAULT_PREFS
  }
}

export function loadPrefs(): Prefs {
  try {
    return parsePrefs(localStorage.getItem(STORAGE_KEY))
  } catch {
    return DEFAULT_PREFS
  }
}

function savePrefs(prefs: Prefs): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
  } catch {
    // Unavailable storage: the choice still applies for this session.
  }
}

/** Reflects prefs on <html> (data attributes drive the CSS) and keeps the status bar color in step. */
export function applyPrefs(prefs: Prefs, root: HTMLElement = document.documentElement): void {
  if (prefs.theme === 'system') delete root.dataset.theme
  else root.dataset.theme = prefs.theme

  if (prefs.textSize === 'system') delete root.dataset.textSize
  else root.dataset.textSize = prefs.textSize

  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    const original = (meta.dataset.original ??= meta.content)
    meta.content = prefs.theme === 'system' ? original : THEME_COLORS[prefs.theme]
  }
}

let current: Prefs = DEFAULT_PREFS
const listeners = new Set<() => void>()

export function initPrefs(): void {
  current = loadPrefs()
  applyPrefs(current)
}

export function getPrefs(): Prefs {
  return current
}

export function setPrefs(update: Partial<Prefs>): void {
  current = { ...current, ...update }
  savePrefs(current)
  applyPrefs(current)
  for (const listener of listeners) listener()
}

export function subscribePrefs(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
