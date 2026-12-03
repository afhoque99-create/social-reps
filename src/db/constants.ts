// Enumerations shared by the database, the rules and the screens. No runtime dependencies, so
// importing them never pulls the backup validator (Zod) into the main bundle.

export const REP_TYPES = [
  'micro',
  'conversation',
  'group',
  'story',
  'banter',
  'invite',
  'hangout',
  'speech',
] as const
export type RepType = (typeof REP_TYPES)[number]

export const REP_TYPE_LABELS: Record<RepType, string> = {
  micro: 'Micro-interaction',
  conversation: 'Conversation',
  group: 'Group meeting',
  story: 'Story told',
  banter: 'Banter',
  invite: 'Invite',
  hangout: 'Hangout',
  speech: 'Speech',
}

export const DURATIONS = ['lt1', '1to2', '2to5', '5to10', '10to20', '20plus'] as const
export type Duration = (typeof DURATIONS)[number]

export const DURATION_LABELS: Record<Duration, string> = {
  lt1: '< 1 min',
  '1to2': '1–2 min',
  '2to5': '2–5 min',
  '5to10': '5–10 min',
  '10to20': '10–20 min',
  '20plus': '20+ min',
}

/** Rough minutes for each bucket, used for "longest conversation" and charts. */
export const DURATION_MINUTES: Record<Duration, number> = {
  lt1: 0.5,
  '1to2': 1.5,
  '2to5': 3.5,
  '5to10': 7.5,
  '10to20': 15,
  '20plus': 25,
}

export const WHERE = [
  'work',
  'class',
  'store',
  'gym',
  'group',
  'meetup',
  'party',
  'family',
  'online',
  'other',
] as const
export type Where = (typeof WHERE)[number]

export const WHERE_LABELS: Record<Where, string> = {
  work: 'Work',
  class: 'Class',
  store: 'Store or café',
  gym: 'Gym',
  group: 'My group',
  meetup: 'Meetup or event',
  party: 'Party',
  family: 'Family',
  online: 'Call or online',
  other: 'Other',
}

export const REP_SKILLS = [
  'follow-up',
  'threading',
  'share-then-ask',
  'exit',
  'story',
  'banter',
  'presence',
  'deeper-question',
  'invite',
] as const
export type RepSkill = (typeof REP_SKILLS)[number]

export const REP_SKILL_LABELS: Record<RepSkill, string> = {
  'follow-up': 'Follow-up',
  threading: 'Threading',
  'share-then-ask': 'Share, then ask',
  exit: 'Clean exit',
  story: 'Story',
  banter: 'Banter',
  presence: 'Presence',
  'deeper-question': 'Deeper question',
  invite: 'Invite',
}

/** Habits that keep anxiety going; dropping one is worth noting. */
export const SAFETY_BEHAVIORS = ['rehearsing', 'phone', 'short-answers'] as const
export type SafetyBehavior = (typeof SAFETY_BEHAVIORS)[number]

export const SAFETY_LABELS: Record<SafetyBehavior, string> = {
  rehearsing: 'Stopped rehearsing lines',
  phone: 'Phone stayed away',
  'short-answers': 'Gave full answers',
}

export const SHARP_HOURS = ['morning', 'midday', 'afternoon', 'evening', 'night'] as const
export type SharpHour = (typeof SHARP_HOURS)[number]

export const SHARP_HOUR_LABELS: Record<SharpHour, string> = {
  morning: 'Morning',
  midday: 'Midday',
  afternoon: 'Afternoon',
  evening: 'Evening',
  night: 'Late night',
}

export const XP_SOURCES = [
  'drill',
  'rep',
  'minimum',
  'baseline',
  'story',
  'review',
  'milestone',
] as const
export type XpSource = (typeof XP_SOURCES)[number]

export const RATING_KEYS = [
  'start',
  'keepGoing',
  'story',
  'funny',
  'talk2min',
  'confidence',
] as const
export type RatingKey = (typeof RATING_KEYS)[number]

export const RATING_LABELS: Record<RatingKey, string> = {
  start: 'Starting a conversation',
  keepGoing: 'Keeping one going',
  story: 'Telling a story',
  funny: 'Being funny',
  talk2min: 'Talking for 2+ minutes',
  confidence: 'Overall confidence',
}

export const BASELINE_PARTS = ['about', 'story', 'random'] as const
export type BaselinePartId = (typeof BASELINE_PARTS)[number]

export const DRILL_FEELS = ['rough', 'okay', 'good'] as const
export type DrillFeel = (typeof DRILL_FEELS)[number]

export const DRILL_FEEL_LABELS: Record<DrillFeel, string> = {
  rough: 'Rough',
  okay: 'Okay',
  good: 'Good',
}

export const RECORDING_KINDS = ['baseline', 'drill', 'video'] as const
export type RecordingKind = (typeof RECORDING_KINDS)[number]

/** Drill recordings are pruned after this many days unless kept; 0 keeps them forever. */
export const RETENTION_CHOICES = [7, 30, 90, 0] as const
export const DEFAULT_RETENTION_DAYS = 30
