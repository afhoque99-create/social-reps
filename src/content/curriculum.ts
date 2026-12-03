// The 6-month plan (Appendix A), in original wording. Weeks 9–26 arrive in Phase 2.
import type { Month } from './schema'

/** What a target counts. Each measure is computed from your logs (see domain/progress.ts). */
export type Measure =
  /** Micro-interactions, plus conversations under 2 minutes. */
  | 'micro'
  /** Conversations, group chats, banter or hangouts of 5+ minutes. */
  | 'convo5'
  /** A group meeting logged (or a group marked visited). */
  | 'groupVisit'
  /** People added to your list. */
  | 'names'
  /** Your baseline (Week 1) recorded. */
  | 'baseline'
  | 'retest13'
  | 'retest26'
  /** Reps where you got an intentional laugh. */
  | 'laughs'
  /** Hangouts outside a structured group. */
  | 'hangouts'
  /** Tracked from Phase 2: stories, live tellings, improv sessions, speeches, plans. */
  | 'stories'
  | 'storiesTold'
  | 'improv'
  | 'manual'

export interface Target {
  id: string
  label: string
  measure: Measure
  count: number
  /** Count within the week or month, or across the whole plan. */
  scope: 'period' | 'ever'
}

export interface Book {
  title: string
  author: string
}

export interface MonthPlan {
  month: Month
  title: string
  /** One line for the Today header. */
  focus: string
  intro: string
  daily: string
  weekly: string
  books: readonly Book[]
  extra?: string
  milestone: { summary: string; targets: readonly Target[] }
}

export interface WeekPlan {
  week: number
  title: string
  focus: string
  tip: string
  targets: readonly Target[]
}

const micro3: Target = {
  id: 'micro-3',
  label: 'Micro-conversations (30 s – 2 min)',
  measure: 'micro',
  count: 3,
  scope: 'period',
}

const groupVisit: Target = {
  id: 'group-visit',
  label: 'Visit your group as a guest',
  measure: 'groupVisit',
  count: 1,
  scope: 'ever',
}

const convo5x3: Target = {
  id: 'convo5-3',
  label: 'Conversations of 5+ minutes',
  measure: 'convo5',
  count: 3,
  scope: 'period',
}

const names3: Target = {
  id: 'names-3',
  label: 'New names learned',
  measure: 'names',
  count: 3,
  scope: 'period',
}

export const MONTHS: Record<Month, MonthPlan> = {
  1: {
    month: 1,
    title: 'Foundations and micro-reps',
    focus: 'A relaxed hello, a comment plus a question, names, and clean exits.',
    intro:
      'This month is about tiny, low-stakes reps. You’re not chasing great conversations yet — you’re showing your brain that saying hi is safe. Each one takes seconds, and each one counts.',
    daily:
      'A 60-second talk out loud, plus one micro-interaction out in the world: a comment, then a question. Lost your place mid-talk? Say “anyway” and keep going.',
    weekly:
      '3 micro-conversations of 30 seconds to 2 minutes, and visit one group as a guest. Holiday or family gatherings count: ask three relatives one follow-up question each.',
    books: [{ title: 'The Social Skills Guidebook', author: 'Chris MacLeod' }],
    extra: 'Watch: Celeste Headlee’s TED talk, “10 ways to have a better conversation”.',
    milestone: {
      summary: '12+ micro-interactions, your baseline recorded, and one group visited.',
      targets: [
        { ...micro3, id: 'm1-micro', label: 'Micro-interactions', count: 12 },
        {
          id: 'm1-baseline',
          label: 'Baseline recorded',
          measure: 'baseline',
          count: 1,
          scope: 'ever',
        },
        { ...groupVisit, id: 'm1-group', label: 'Group visited' },
      ],
    },
  },
  2: {
    month: 2,
    title: 'Small talk that doesn’t die',
    focus: 'Follow-ups, threading, share-then-ask, FORD and clean exits.',
    intro:
      'Now you stretch those micro-chats into real small talk. The secret isn’t clever lines — it’s listening for the free information people hand you and asking about it.',
    daily:
      'Spot the threads in 3 minutes of a podcast interview, and do a 5-minute small-talk rehearsal in Claude voice mode.',
    weekly:
      '3 conversations aiming for 5+ minutes. Learn 3 names at your group, and use them the next week.',
    books: [
      { title: 'The Fine Art of Small Talk', author: 'Debra Fine' },
      { title: 'Conversationally Speaking (optional)', author: 'Alan Garner' },
    ],
    milestone: {
      summary: 'Three 5-minute conversations, and 5 people at your group known by name.',
      targets: [
        { ...convo5x3, id: 'm2-convo5', label: '5-minute conversations' },
        {
          id: 'm2-names',
          label: 'People known by name',
          measure: 'names',
          count: 5,
          scope: 'ever',
        },
      ],
    },
  },
  3: {
    month: 3,
    title: 'Speaking without losing your place',
    focus: 'Headline first, simple structures, pausing instead of “um”, and recovery lines.',
    intro:
      'This month you practice talking for longer without losing the thread. Lead with your point, lean on a simple structure, and let a pause do the work a filler word used to do.',
    daily:
      'A Table Topics drill on video. Twice a week, rewatch one and count fillers and lost-thread moments.',
    weekly:
      'Join Toastmasters and volunteer for Table Topics at every meeting. Answer one question out loud each week at work, in class or on a call.',
    books: [{ title: 'Think Faster, Talk Smarter', author: 'Matt Abrahams' }],
    extra: 'Listen: the Think Fast, Talk Smart podcast. Try Yoodli for speech feedback.',
    milestone: {
      summary: 'Your Ice Breaker speech (4–6 minutes) delivered, and the Week 13 retest.',
      targets: [
        {
          id: 'm3-icebreaker',
          label: 'Ice Breaker delivered',
          measure: 'manual',
          count: 1,
          scope: 'ever',
        },
        { id: 'm3-retest', label: 'Week 13 retest', measure: 'retest13', count: 1, scope: 'ever' },
      ],
    },
  },
  4: {
    month: 4,
    title: 'Storytelling',
    focus: 'Homework for Life, the 5-second turn, starting in the action, stakes, the story spine.',
    intro:
      'Everyone has stories; most people just don’t notice them. This month you collect small moments every night and learn to tell them short, with a clear turn.',
    daily:
      '5 minutes of Homework for Life, then tell one story out loud and retell it 20% shorter.',
    weekly:
      'Tell 2 stories in real conversations, and give one story speech at Toastmasters this month. Book next month’s improv class now.',
    books: [{ title: 'Storyworthy', author: 'Matthew Dicks' }],
    extra: 'Listen: The Moth podcast.',
    milestone: {
      summary: '10 stories banked, and 8+ told to real people.',
      targets: [
        { id: 'm4-stories', label: 'Stories banked', measure: 'stories', count: 10, scope: 'ever' },
        {
          id: 'm4-told',
          label: 'Told to real people',
          measure: 'storiesTold',
          count: 8,
          scope: 'ever',
        },
      ],
    },
  },
  5: {
    month: 5,
    title: 'Humor, banter and play',
    focus: 'Observation, exaggeration, playful misreading, callbacks, yes-and.',
    intro:
      'Funny is mostly noticing things and saying them a little bigger. This month is about play: low pressure, lots of tries, and teasing choices, never traits.',
    daily:
      '3 observations, then exaggerate one of them 3 ways. A few times a week, name one technique from a 5-minute stand-up clip.',
    weekly: 'Your improv class, plus one banter move in each real conversation.',
    books: [
      { title: 'Humor, Seriously', author: 'Jennifer Aaker and Naomi Bagdonas' },
      { title: 'Improv Wisdom', author: 'Patricia Ryan Madson' },
    ],
    milestone: {
      summary:
        'Improv Level One finished (or 6 sessions), and intentional laughs in 5 conversations.',
      targets: [
        { id: 'm5-improv', label: 'Improv sessions', measure: 'improv', count: 6, scope: 'ever' },
        {
          id: 'm5-laughs',
          label: 'Conversations with a laugh',
          measure: 'laughs',
          count: 5,
          scope: 'period',
        },
      ],
    },
  },
  6: {
    month: 6,
    title: 'Charisma and making friends',
    focus: 'Presence, warmth plus calm, deeper questions, the specific invite, hosting.',
    intro:
      'Friendships grow from time together. This month you turn good chats into plans: be present, go a little deeper, and make the specific, low-stakes invite.',
    daily: 'One presence rep in each conversation, and one deeper question a day.',
    weekly:
      'This month: invite 2 people to something, host 1 small hangout, and do one final performance — a Toastmasters speech or a story at an open mic.',
    books: [
      { title: 'The Charisma Myth', author: 'Olivia Fox Cabane' },
      { title: 'Supercommunicators (optional)', author: 'Charles Duhigg' },
    ],
    milestone: {
      summary:
        'The Week 26 retest, 2+ hangouts outside a structured group, and a plan for months 7–12.',
      targets: [
        { id: 'm6-retest', label: 'Week 26 retest', measure: 'retest26', count: 1, scope: 'ever' },
        { id: 'm6-hangouts', label: 'Hangouts', measure: 'hangouts', count: 2, scope: 'period' },
        {
          id: 'm6-plan',
          label: 'Plan for months 7–12',
          measure: 'manual',
          count: 1,
          scope: 'ever',
        },
      ],
    },
  },
}

export const WEEKS: readonly WeekPlan[] = [
  {
    week: 1,
    title: 'Set up and say hi',
    focus: 'Record your baseline, then aim for one relaxed hello a day.',
    tip: 'Start with the easiest people: a cashier, a barista, someone holding a door. A smile and “hey, how’s it going?” is a full rep.',
    targets: [micro3],
  },
  {
    week: 2,
    title: 'Comment, then ask',
    focus: 'Say something about what you both can see, then ask a simple question.',
    tip: '“This line’s long for a Tuesday — is it always like this?” Shared situations hand you an opener for free.',
    targets: [micro3, groupVisit],
  },
  {
    week: 3,
    title: 'Names',
    focus: 'Introduce yourself, catch their name, and use it once before you leave.',
    tip: 'Say it back right away — “Nice to meet you, Priya” — then link it to one thing they told you.',
    targets: [micro3, groupVisit],
  },
  {
    week: 4,
    title: 'Clean exits',
    focus: 'End on a high note: thank them, use their name, point to next time.',
    tip: 'A clean exit makes the next hello easier. “I’ll let you get back to it — see you Thursday?”',
    targets: [micro3],
  },
  {
    week: 5,
    title: 'Follow-ups',
    focus: 'Ask one follow-up before you change the subject: how, why, or what happened next.',
    tip: 'Follow-ups beat clever lines. People tend to like you more when you ask about what they just said.',
    targets: [convo5x3, names3],
  },
  {
    week: 6,
    title: 'Pull a thread',
    focus: 'Listen for free information — a place, a plan, a feeling — and ask about one piece.',
    tip: '“I just got back from Austin” holds three threads: the trip, why Austin, and what they did there.',
    targets: [convo5x3],
  },
  {
    week: 7,
    title: 'Share, then ask',
    focus: 'Give a little of your own answer, then hand it back. Blank? Try FORD.',
    tip: 'FORD = family, occupation, recreation, dreams. “What do you get up to on weekends?” works almost anywhere.',
    targets: [convo5x3, names3],
  },
  {
    week: 8,
    title: 'Longer chats, cleaner exits',
    focus: 'Stay in a few longer conversations, then leave them well.',
    tip: 'When a chat starts to slow, that’s your cue — not a failure. Wrap it with their name and a “see you soon”.',
    targets: [convo5x3],
  },
]

export function weekPlan(week: number): WeekPlan | undefined {
  return WEEKS.find((plan) => plan.week === week)
}
