// Shared types for every content bank. All wording is original (see STYLE.md).

export const MONTHS = [1, 2, 3, 4, 5, 6] as const
export type Month = (typeof MONTHS)[number]

/** 1 = easy, 2 = medium, 3 = stretch. */
export const DIFFICULTIES = [1, 2, 3] as const
export type Difficulty = (typeof DIFFICULTIES)[number]

export const SKILLS = [
  // Month 1: foundations and micro-reps
  'hello',
  'comment-question',
  'names',
  'exit',
  // Month 2: small talk that doesn't die
  'follow-up',
  'threading',
  'share-then-ask',
  'ford',
  // Month 3: speaking without losing your place
  'headline',
  'structure',
  'pausing',
  'recovery',
  // Month 4: storytelling
  'story',
  // Month 5: humor, banter and play
  'humor',
  'banter',
  // Month 6: charisma and making friends
  'presence',
  'deeper-question',
  'invite',
  'hosting',
  // Any month
  'listening',
  'career',
] as const
export type Skill = (typeof SKILLS)[number]

export interface Tags {
  /** Months the item suits best. Prompt rotation prefers items tagged for the current month. */
  months: readonly Month[]
  skills: readonly Skill[]
  difficulty: Difficulty
}

export interface ContentItem {
  /** Stable id. Never change or reuse one: history and rotation refer to it. */
  id: string
  tags: Tags
}

// 60-second talk topics (also used for the baseline's random-topic part)

export const TOPIC_CATEGORIES = [
  'everyday',
  'opinion',
  'memory',
  'hypothetical',
  'local',
  'food',
  'tech',
  'games-media',
  'work-school',
  'how-to',
  'random',
] as const
export type TopicCategory = (typeof TOPIC_CATEGORIES)[number]

export interface Topic extends ContentItem {
  category: TopicCategory
  /** The prompt as shown on the card, for example “Defend your go-to fast-food order.” */
  text: string
}

// Thread spotting

export interface Thread {
  /** The piece of free information, in a few words. */
  thread: string
  /** 1–3 natural follow-up questions that pick up this thread. */
  followUps: readonly string[]
}

export interface Monologue extends ContentItem {
  /** Who is talking and where, for example “Jordan, a classmate, before lecture”. */
  speaker: string
  /** 70–150 words in a natural spoken style. */
  text: string
  /** 3–5 threads someone could pick up. */
  threads: readonly Thread[]
}

// Follow-up questions and the follow-up builder

export const FOLLOW_UP_KINDS = [
  'tell-more',
  'how',
  'why',
  'feeling',
  'what-next',
  'detail',
  'opinion',
  'advice',
  'compare',
] as const
export type FollowUpKind = (typeof FOLLOW_UP_KINDS)[number]

/** FORD: family, occupation, recreation, dreams. Safe ground when your mind goes blank. */
export const FORD_AREAS = ['family', 'occupation', 'recreation', 'dreams'] as const
export type FordArea = (typeof FORD_AREAS)[number]

export interface FollowUpQuestion extends ContentItem {
  kind: FollowUpKind
  /** Set when the question opens one of the FORD areas. */
  ford?: FordArea
  text: string
}

export interface BuilderStatement extends ContentItem {
  /** Who says it and where, for example “A coworker, Monday morning”. */
  context: string
  /** What they say, in their words. */
  statement: string
  /** 3–4 strong follow-up questions to compare against. */
  examples: readonly string[]
  /** Set when the statement opens a FORD area (used by the FORD variant). */
  ford?: FordArea
}

// Openers, names and exits

export const PLACES = [
  'coffee-shop',
  'class',
  'work',
  'gym',
  'meetup',
  'group',
  'party',
  'store',
  'games',
  'outdoors',
  'transit',
  'event',
  'online',
] as const
export type Place = (typeof PLACES)[number]

export const OPENER_KINDS = [
  'situation-question',
  'name-context',
  'shared-task',
  'compliment',
  'simple-question',
] as const
export type OpenerKind = (typeof OPENER_KINDS)[number]

export interface Opener extends ContentItem {
  place: Place
  kind: OpenerKind
  /** The moment, in a few words, for example “In line at a food truck”. */
  situation: string
  /** The opener itself. Only name-context lines use {name}, the user’s own name. */
  line: string
}

export interface NamePractice extends ContentItem {
  place: Place
  /** The moment, for example “A meetup icebreaker table”. */
  situation: string
  /** What the other person says, including their first name. */
  intro: string
  /** 2–3 natural replies that use the name once. */
  examples: readonly string[]
  /** Link the name to a detail they shared, for example “Dev → the one restoring a ’98 Civic”. */
  memoryHook: string
}

export const EXIT_KINDS = [
  'refill',
  'see-you',
  'task',
  'introduce',
  'time',
  'follow-up',
  'group',
] as const
export type ExitKind = (typeof EXIT_KINDS)[number]

export interface ExitLine extends ContentItem {
  place: Place
  kind: ExitKind
  /** When the line fits, for example “Leaving a meetup chat to talk to the host”. */
  context: string
  line: string
}
