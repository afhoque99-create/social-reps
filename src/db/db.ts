// The app's only data store: IndexedDB through Dexie. Each version only adds tables or indexes,
// and every upgrade is covered by a test.
import { Dexie, type EntityTable } from 'dexie'
import { defaultRungs } from '../content/ladder'
import type {
  Baseline,
  DayMark,
  DrillSession,
  LadderRung,
  Meta,
  Person,
  Recording,
  RecordingData,
  Rep,
  Settings,
  XpEvent,
} from './schema'

export const DB_NAME = 'social-reps'

export type SocialRepsDb = Dexie & {
  settings: EntityTable<Settings, 'id'>
  meta: EntityTable<Meta, 'key'>
  baselines: EntityTable<Baseline, 'id'>
  drillSessions: EntityTable<DrillSession, 'id'>
  reps: EntityTable<Rep, 'id'>
  ladderRungs: EntityTable<LadderRung, 'id'>
  people: EntityTable<Person, 'id'>
  recordings: EntityTable<Recording, 'id'>
  recordingData: EntityTable<RecordingData, 'id'>
  xpEvents: EntityTable<XpEvent, 'id'>
  dayMarks: EntityTable<DayMark, 'day'>
}

export const TABLE_NAMES = [
  'settings',
  'meta',
  'baselines',
  'drillSessions',
  'reps',
  'ladderRungs',
  'people',
  'recordings',
  'recordingData',
  'xpEvents',
  'dayMarks',
] as const
export type TableName = (typeof TABLE_NAMES)[number]

/** Version 1 tables: the primary key first, then indexes. */
export const SCHEMA_V1: Record<TableName, string> = {
  settings: 'id',
  meta: 'key',
  baselines: 'id, week',
  drillSessions: 'id, day, drillId',
  reps: 'id, day, type, rungId, personId',
  ladderRungs: 'id, order',
  people: 'id, name',
  recordings: 'id, createdAt, kind',
  recordingData: 'id',
  xpEvents: 'id, day, source',
  dayMarks: 'day',
}

export function openDb(name = DB_NAME): SocialRepsDb {
  // Dexie's documented typing pattern: the tables exist once version(1) is declared below.
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const database = new Dexie(name) as SocialRepsDb
  database.version(1).stores(SCHEMA_V1)
  // Runs once, when the database is first created on this device.
  database.on('populate', (tx) => tx.table('ladderRungs').bulkAdd(defaultRungs()))
  return database
}

export const db = openDb()

export function newId(): string {
  return crypto.randomUUID()
}

/** Drops undefined fields so stored rows and backups stay tidy. */
export function compact<T extends object>(value: T): T {
  const copy = { ...value }
  for (const key of Reflect.ownKeys(copy)) {
    if (Reflect.get(copy, key) === undefined) Reflect.deleteProperty(copy, key)
  }
  return copy
}
