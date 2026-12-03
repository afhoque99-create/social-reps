// The exposure ladder (Appendix A), easiest first. Ids are stable: reps refer to them.
import { tierForOrder } from '../domain/ladder'

export interface RungSeed {
  id: string
  order: number
  label: string
  /** How to make the rep easy to start. */
  tip: string
}

export const LADDER: readonly RungSeed[] = [
  {
    id: 'rung-01',
    order: 1,
    label: 'Say hi and smile at a cashier.',
    tip: 'A second of eye contact, a smile, “Hi, how’s it going?” That’s the whole rep.',
  },
  {
    id: 'rung-02',
    order: 2,
    label: 'Ask a stranger a simple question.',
    tip: 'The time, directions, or “Have you tried anything here that’s good?”',
  },
  {
    id: 'rung-03',
    order: 3,
    label: 'Compliment something someone chose.',
    tip: 'A sticker, a jacket, a book, a playlist. Then ask where it’s from.',
  },
  {
    id: 'rung-04',
    order: 4,
    label: 'Comment on a shared situation, then ask a question.',
    tip: '“This rain came out of nowhere — did you get caught in it?”',
  },
  {
    id: 'rung-05',
    order: 5,
    label: 'Have a 2-minute chat with a classmate or coworker.',
    tip: 'Ask about their weekend, then one follow-up. Two minutes goes fast.',
  },
  {
    id: 'rung-06',
    order: 6,
    label: 'Introduce yourself to someone new at your group.',
    tip: '“Hi, I’m new — what brought you here?” Groups expect this; it’s why they meet.',
  },
  {
    id: 'rung-07',
    order: 7,
    label: 'Join a group conversation already in progress.',
    tip: 'Stand at the edge, listen, nod, and add one comment or question when there’s a gap.',
  },
  {
    id: 'rung-08',
    order: 8,
    label: 'Hold a 10-minute conversation with someone you just met.',
    tip: 'Follow-ups and threads carry you. If it stalls, try FORD.',
  },
  {
    id: 'rung-09',
    order: 9,
    label: 'Tell a story to two or more people.',
    tip: 'Hook, stakes, turn, point — under two minutes. A small story is perfect.',
  },
  {
    id: 'rung-10',
    order: 10,
    label: 'Answer a Table Topic in front of the room.',
    tip: 'Headline first, then one example. Pauses look confident from the audience.',
  },
  {
    id: 'rung-11',
    order: 11,
    label: 'Ask someone for their number or socials.',
    tip: '“This was fun — want to swap Instagrams so I can send you that link?”',
  },
  {
    id: 'rung-12',
    order: 12,
    label: 'Invite someone to a one-on-one hangout.',
    tip: 'Specific and low stakes: a place, a day, an easy out. “Tacos Thursday after class?”',
  },
  {
    id: 'rung-13',
    order: 13,
    label: 'Host a small hangout.',
    tip: 'Keep it simple: a game night, a food-truck run, a walk at the park. Two guests count.',
  },
  {
    id: 'rung-14',
    order: 14,
    label: 'Tell a story or give a speech at an open mic.',
    tip: 'Pick a story you’ve told before. The goal is to stand up, not to be perfect.',
  },
]

/** Rows to seed the ladderRungs table with. */
export function defaultRungs() {
  return LADDER.map((rung) => ({
    id: rung.id,
    order: rung.order,
    label: rung.label,
    custom: false,
    tier: tierForOrder(rung.order),
  }))
}

export function rungTip(id: string): string | undefined {
  return LADDER.find((rung) => rung.id === id)?.tip
}
