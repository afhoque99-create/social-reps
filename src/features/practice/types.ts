import type { Month } from '../../content/schema'
import type { Settings } from '../../db/schema'

export interface DrillProps {
  settings: Settings
  month: Month
  week: number
  /** Starts a fresh round of the same drill. */
  onAgain: () => void
}
