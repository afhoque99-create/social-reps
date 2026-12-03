// Regenerates public/devcheck/test.ics, the static calendar file the Device check opens over HTTPS.
// Run with: node scripts/gen-devcheck-ics.ts
import { mkdirSync, writeFileSync } from 'node:fs'
import { buildIcs } from '../src/lib/ics.ts'

const ics = buildIcs(
  [
    {
      uid: 'device-check-static@social-reps',
      title: 'Social Reps test event (safe to delete)',
      start: { kind: 'zoned', tz: 'America/Chicago', date: '2027-01-15', time: '10:00' },
      durationMinutes: 10,
      description:
        'Created by the Social Reps Device check (hosted file method). You can delete it.',
      alarmMinutesBefore: [10],
    },
  ],
  { now: new Date('2026-12-02T12:00:00Z') },
)

mkdirSync('public/devcheck', { recursive: true })
writeFileSync('public/devcheck/test.ics', ics)
console.log(`Wrote public/devcheck/test.ics (${ics.length} bytes)`)
