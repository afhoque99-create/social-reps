// Leitner flashcards: five boxes reviewed after 1, 2, 4, 8 and 16 days. A right answer moves a
// card up a box; a miss sends it back to box 1.
import { addDays, type Day } from './dates'

export const BOX_INTERVALS = [1, 2, 4, 8, 16] as const
export const TOP_BOX = BOX_INTERVALS.length

export interface CardState {
  box: number
  due: Day
}

export function review(card: CardState, remembered: boolean, today: Day): CardState {
  const box = remembered ? Math.min(card.box + 1, TOP_BOX) : 1
  return { box, due: addDays(today, BOX_INTERVALS[box - 1] ?? 1) }
}

export function isDue(card: CardState, today: Day): boolean {
  return card.due <= today
}
