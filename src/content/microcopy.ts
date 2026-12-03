// Kind words for the moments that matter. Missed days and flat chats are normal.
import type { StreakStatus } from '../domain/streak'

export const STREAK_COPY: Record<StreakStatus, string> = {
  new: 'Your first rep starts the streak.',
  'done-today': 'Today counts. Nice.',
  'on-track': 'One rep, drill or minimum day keeps it going.',
  'keep-alive': 'Missed yesterday — that’s fine. Do the minimum today and the streak stays.',
  'fresh-start': 'Fresh start. One small rep today begins a new run.',
}

export const AFTER_DRILL = [
  'Done. Showing up is the skill.',
  'That’s a rep. Your future self says thanks.',
  'Logged. Small and often beats big and rare.',
  'Nice work. It gets easier every time.',
  'Done — and it counts no matter how it felt.',
] as const

export const AFTER_REP = [
  'You went out and did it. That’s the hard part.',
  'Logged. Every rep adds up, even the short ones.',
  'Nice. Attempts are what count here.',
  'That took courage, even if it didn’t feel like it.',
  'Rep saved. Flat chats are normal — you still did it.',
] as const

/** Fills the {name} placeholder with your name from Settings. */
export function fillName(text: string, name: string): string {
  return text.replaceAll('{name}', name.trim() || 'your name')
}

export function pickLine<T extends readonly string[]>(lines: T, seed: number): T[number] {
  return lines[Math.abs(seed) % lines.length] ?? lines[0] ?? ''
}

export interface IntroCard {
  title: string
  body: string
}

/** The three swipe cards shown during setup. */
export const HOW_IT_WORKS: readonly IntroCard[] = [
  {
    title: 'Reps over reading',
    body: 'Confidence comes from doing, not studying. The app keeps lessons short and points you at real conversations — those are the reps that count most.',
  },
  {
    title: 'The liking gap',
    body: 'After a chat, people usually like us more than we think. When your brain replays the awkward bits, remember: they probably barely noticed.',
  },
  {
    title: 'Never miss twice',
    body: 'Missing a day is normal. Missing two in a row is when habits slip. On a rough day, do the minimum — one tiny rep keeps the streak alive.',
  },
]

export const BASELINE_PROMPTS = {
  about: {
    title: 'About you',
    seconds: 60,
    prompt:
      'Talk about yourself: where you’re from, what you’re into, and what you’re working toward.',
  },
  story: {
    title: 'A story from this year',
    seconds: 90,
    prompt: 'Tell a story from this year: what happened, how it went, and why it stuck with you.',
  },
  random: {
    title: 'A random topic',
    seconds: 60,
    prompt: '',
  },
} as const
