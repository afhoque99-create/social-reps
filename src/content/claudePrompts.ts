// Prompts to paste into Claude voice mode. One tap copies; the app never sends anything itself.
import type { ContentItem } from './schema'

export interface ClaudePrompt extends ContentItem {
  title: string
  /** Where you are and who Claude plays. */
  scene: string
  prompt: string
}

function smallTalk(role: string, setting: string, opening: string): string {
  return [
    `Let’s practice small talk in voice mode. You’re ${role}, and I’m someone you just met ${setting}.`,
    'Keep each reply to one or two casual sentences, like real small talk, and drop small details I could ask about.',
    'Ask me a question now and then, but let me carry the conversation sometimes. If I go quiet, wait a beat, then make a light comment.',
    'Be friendly and natural, not a coach, until I say “stop”.',
    'Then give me quick feedback: one thing that worked, one follow-up I could have asked, and one thing to try next time.',
    `Start by ${opening}.`,
  ].join(' ')
}

export const CLAUDE_PROMPTS: readonly ClaudePrompt[] = [
  {
    id: 'claude-01',
    title: 'Break room at work',
    scene: 'A coworker from another team, Monday morning',
    prompt: smallTalk(
      'a coworker from another team named Jordan',
      'in the break room on a Monday morning',
      'saying something about the coffee machine acting up',
    ),
    tags: { months: [2], skills: ['follow-up', 'share-then-ask'], difficulty: 1 },
  },
  {
    id: 'claude-02',
    title: 'Before class starts',
    scene: 'A classmate waiting for the professor',
    prompt: smallTalk(
      'a classmate named Ana who sits two seats over',
      'while waiting for the professor to show up',
      'asking if I finished the reading',
    ),
    tags: { months: [2], skills: ['follow-up', 'ford'], difficulty: 1 },
  },
  {
    id: 'claude-03',
    title: 'Tech meetup snacks',
    scene: 'Someone by the snack table at a cloud security meetup',
    prompt: smallTalk(
      'a friendly engineer named Sam at a cloud security meetup in Dallas',
      'by the snack table before the talk starts',
      'commenting on the pizza situation',
    ),
    tags: { months: [2], skills: ['follow-up', 'threading'], difficulty: 2 },
  },
  {
    id: 'claude-04',
    title: 'Toastmasters break',
    scene: 'A member who’s been coming for a year',
    prompt: smallTalk(
      'a Toastmasters member named Grace who has been coming for about a year',
      'during the break at my first or second meeting',
      'asking what I thought of the Table Topics round',
    ),
    tags: { months: [2], skills: ['follow-up', 'share-then-ask'], difficulty: 1 },
  },
  {
    id: 'claude-05',
    title: 'At the gym',
    scene: 'Someone waiting for the same bench',
    prompt: smallTalk(
      'a regular at my gym named Marcus',
      'while we both wait for the same bench',
      'asking how many sets I have left',
    ),
    tags: { months: [2], skills: ['follow-up', 'ford'], difficulty: 2 },
  },
  {
    id: 'claude-06',
    title: 'Party, only know the host',
    scene: 'Someone else in the kitchen at a friend’s place',
    prompt: smallTalk(
      'a guest named Priya who also only knows the host',
      'in the kitchen at a small party',
      'asking how I know the host',
    ),
    tags: { months: [2], skills: ['follow-up', 'threading'], difficulty: 3 },
  },
  {
    id: 'claude-07',
    title: 'Coffee shop regular',
    scene: 'Someone at the next table with a laptop full of stickers',
    prompt: smallTalk(
      'a coffee shop regular named Leo with a laptop covered in stickers',
      'at the next table, after I complimented one of the stickers',
      'telling me where the sticker came from',
    ),
    tags: { months: [2], skills: ['follow-up', 'threading'], difficulty: 2 },
  },
  {
    id: 'claude-08',
    title: 'Board game café',
    scene: 'A player at your table between rounds',
    prompt: smallTalk(
      'a player named Nia at a board game café',
      'at a shared table between rounds',
      'joking about who is winning',
    ),
    tags: { months: [2], skills: ['follow-up', 'share-then-ask'], difficulty: 2 },
  },
]
