// Local groups around Richardson and Dallas (Appendix B). Schedules were last checked in
// December 2026; the app asks you to confirm before you go.
import type { Month } from './schema'

export const GROUPS_LAST_CHECKED = 'December 2026'

export interface GroupSchedule {
  /** 0 = Sunday … 6 = Saturday. */
  weekday: number
  /** Which occurrences in the month (1–5, or -1 for the last). Omit for every week. */
  nth?: readonly number[]
  /** 24-hour "HH:mm", Dallas time. */
  time: string
}

export type GroupKind = 'toastmasters' | 'improv' | 'storytelling' | 'professional' | 'speaking'

export interface LocalGroup {
  id: string
  name: string
  kind: GroupKind
  url: string
  /** A good fit for the weekly group you pick during setup. */
  regular: boolean
  schedule?: GroupSchedule
  scheduleText: string
  place?: string
  address?: string
  notes: string
  months: readonly Month[]
}

export const GROUPS: readonly LocalGroup[] = [
  {
    id: 'richardson-evening-tm',
    name: 'Richardson Evening Toastmasters',
    kind: 'toastmasters',
    url: 'https://toastmasters.org/Find-a-Club/00002690-richardson-evening-toastmasters',
    regular: true,
    schedule: { weekday: 2, nth: [1, 2, 4, 5], time: '18:45' },
    scheduleText: 'Tuesdays at 6:45 pm (1st, 2nd, 4th and 5th); a social outing on the 3rd Tuesday',
    place: 'The Drawing Board',
    address: '1900 Jay Ell Dr, Richardson, TX 75081',
    notes: 'Free to visit and open to all.',
    months: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'richardson-icebreakers-tm',
    name: 'Richardson Icebreakers (Toastmasters)',
    kind: 'toastmasters',
    url: 'https://toastmasters.org/Find-a-Club/00004446-richardson-icebreakers',
    regular: true,
    schedule: { weekday: 4, nth: [1, 3], time: '19:00' },
    scheduleText: '1st and 3rd Thursdays at 7:00 pm',
    place: 'St. Barnabas Presbyterian Church',
    address: '1220 W Belt Line Rd, Richardson, TX 75080',
    notes: 'Hybrid: in person or online.',
    months: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'isaca-north-texas',
    name: 'ISACA North Texas',
    kind: 'professional',
    url: 'https://engage.isaca.org/northtexaschapter/about/aboutchapter',
    regular: true,
    scheduleText: 'Monthly IT and security meetings, September to June',
    notes: 'In person and virtual. Good for career conversations.',
    months: [2, 3, 4, 5, 6],
  },
  {
    id: 'nsa-dallas',
    name: 'National Stuttering Association, Dallas adult chapter',
    kind: 'speaking',
    url: 'https://www.westutter.org/chapter/dallas',
    regular: true,
    schedule: { weekday: 2, nth: [-1], time: '18:30' },
    scheduleText: 'Last Tuesday of each month at 6:30 pm',
    place: 'Callier Center',
    address: '1966 Inwood Rd, Dallas, TX 75235',
    notes: 'Free.',
    months: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'dallas-comedy-club',
    name: 'Dallas Comedy Club Training Center',
    kind: 'improv',
    url: 'https://dcctc.coursestorm.com/',
    regular: false,
    scheduleText:
      'Has run free one-hour Improv 101 drop-ins (RSVP), 8-week Level One improv, and Intro to Storytelling',
    address: '3036 Elm St, Dallas, TX 75226',
    notes: 'Check the class list for current dates.',
    months: [4, 5],
  },
  {
    id: 'stomping-ground',
    name: 'Stomping Ground Comedy',
    kind: 'improv',
    url: 'https://www.eventbrite.com/e/level-one-improv-introduction-to-improvisation-tickets-1865985255129',
    regular: false,
    scheduleText: 'Level One Improv classes',
    address: '1350 Manufacturing St, Suite 109, Dallas, TX 75207',
    notes: 'The listed class has passed; look for the next session.',
    months: [5],
  },
  {
    id: 'stewpot-story-slam',
    name: 'Stewpot Story Slam',
    kind: 'storytelling',
    url: 'https://www.eventbrite.com/e/1999940093657/',
    regular: false,
    scheduleText: 'Storytelling open mic, friendly to first-time performers',
    place: 'Last listed at Four Corners Brewing',
    address: '1311 S Ervay St, Dallas, TX 75215',
    notes: 'The listed date has passed; look for the next slam.',
    months: [4, 6],
  },
]

export function findGroup(id: string | undefined): LocalGroup | undefined {
  return id ? GROUPS.find((group) => group.id === id) : undefined
}
