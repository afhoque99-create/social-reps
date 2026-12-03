// Drill definitions. Each month unlocks its set; earlier drills stay available.
import type { Month, Skill } from './schema'

export const DRILL_IDS = [
  'talk60',
  'microRep',
  'threadSpot',
  'followUp',
  'podcastThreads',
  'claudeTalk',
] as const
export type DrillId = (typeof DRILL_IDS)[number]

export interface DrillInfo {
  id: DrillId
  name: string
  /** The month it unlocks. */
  month: Month
  /** Typical length, including the quick log. */
  minutes: number
  summary: string
  steps: readonly string[]
  skills: readonly Skill[]
}

export const DRILLS: Record<DrillId, DrillInfo> = {
  talk60: {
    id: 'talk60',
    name: '60-second talk',
    month: 1,
    minutes: 3,
    summary: 'Talk for one minute on a random topic. Lost your place? Say “anyway” and keep going.',
    steps: [
      'Read the topic and take one slow breath.',
      'Talk until the timer ends. No restarts.',
      'Tap the counters for fillers and lost-thread moments, live or on playback.',
    ],
    skills: ['headline', 'pausing', 'recovery'],
  },
  microRep: {
    id: 'microRep',
    name: 'Micro-rep rehearsal',
    month: 1,
    minutes: 4,
    summary:
      'Say a hello, a comment plus a question, a name or an exit out loud before you need it.',
    steps: [
      'Read the moment.',
      'Say your line out loud, like you mean it.',
      'Compare with a few examples, then try one more.',
    ],
    skills: ['hello', 'comment-question', 'names', 'exit'],
  },
  threadSpot: {
    id: 'threadSpot',
    name: 'Thread spotting',
    month: 1,
    minutes: 5,
    summary: 'Read what someone says, spot 3 threads you could follow, then compare.',
    steps: [
      'Read it, or have your phone read it to you.',
      'Write or say 3 threads: places, plans, feelings, odd details.',
      'Compare with example threads and follow-up questions.',
    ],
    skills: ['threading', 'follow-up', 'listening'],
  },
  followUp: {
    id: 'followUp',
    name: 'Follow-up builder',
    month: 2,
    minutes: 4,
    summary: 'Someone says something. Come up with two follow-ups, then compare with examples.',
    steps: [
      'Read what they said.',
      'Write or say two follow-up questions.',
      'Compare with examples. FORD rounds ask you to steer into one area.',
    ],
    skills: ['follow-up', 'ford', 'threading'],
  },
  podcastThreads: {
    id: 'podcastThreads',
    name: 'Podcast thread spotting',
    month: 2,
    minutes: 5,
    summary: 'Play 3 minutes of a podcast interview and tap every thread you hear.',
    steps: [
      'Open any interview podcast and press play.',
      'Start the 3-minute timer. Tap each time you hear a thread you could follow.',
      'Note the best one and the question you’d ask.',
    ],
    skills: ['threading', 'listening'],
  },
  claudeTalk: {
    id: 'claudeTalk',
    name: 'Claude small-talk rehearsal',
    month: 2,
    minutes: 7,
    summary: 'A 5-minute voice chat with Claude playing someone you just met.',
    steps: [
      'Copy the scenario prompt and open Claude.',
      'Paste it, switch to voice mode, and start the timer here.',
      'Say “stop” at the end to get quick feedback.',
    ],
    skills: ['follow-up', 'share-then-ask', 'ford'],
  },
}

/** Today's drill rotates through these. Months 3–6 get their own drills in Phase 2. */
export const DAILY_DRILLS: Record<Month, readonly DrillId[]> = {
  1: ['talk60'],
  2: ['podcastThreads', 'claudeTalk'],
  3: ['talk60', 'followUp'],
  4: ['talk60', 'threadSpot'],
  5: ['talk60', 'followUp'],
  6: ['talk60', 'claudeTalk'],
}

export function isDrillId(value: string | undefined): value is DrillId {
  return DRILL_IDS.some((id) => id === value)
}

export function unlockedDrills(month: Month): DrillInfo[] {
  return DRILL_IDS.map((id) => DRILLS[id]).filter((drill) => drill.month <= month)
}

/** Micro-rep rehearsal variants: the four Month 1 skills. */
export const MICRO_SKILLS = ['hello', 'comment', 'names', 'exit'] as const
export type MicroSkill = (typeof MICRO_SKILLS)[number]

export const MICRO_SKILL_INFO: Record<MicroSkill, { name: string; task: string }> = {
  hello: {
    name: 'Relaxed hello',
    task: 'Say a simple, warm hello you could use here. Smile with your eyes.',
  },
  comment: {
    name: 'Comment, then ask',
    task: 'Comment on something you both notice, then ask an easy question.',
  },
  names: {
    name: 'Names',
    task: 'Reply in a way that uses their name once, naturally.',
  },
  exit: {
    name: 'Clean exit',
    task: 'Wrap it up warmly: appreciate the chat, use their name if you can, point to next time.',
  },
}

export interface Podcast {
  name: string
  host: string
  url: string
  why: string
}

export const PODCASTS: readonly Podcast[] = [
  {
    name: 'Think Fast, Talk Smart',
    host: 'Matt Abrahams (Stanford GSB)',
    url: 'https://www.gsb.stanford.edu/business-podcasts/think-fast-talk-smart',
    why: 'Short interviews about communication, packed with threads.',
  },
]

export const CLAUDE_URL = 'https://claude.ai/new'
