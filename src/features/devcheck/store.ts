import { useSyncExternalStore } from 'react'
import { z } from 'zod'

// Device check results persist in localStorage so a crash or a forced close (some calendar
// methods can strand an iOS web app) never loses what was already tested.

const CheckResultSchema = z.object({
  status: z.enum(['pass', 'warn', 'fail', 'info']),
  summary: z.string(),
  details: z.record(z.string(), z.unknown()).optional(),
  at: z.string(),
})

const DeviceReportSchema = z.object({
  results: z.record(z.string(), CheckResultSchema),
  answers: z.record(z.string(), z.string()),
})

export type CheckResult = z.infer<typeof CheckResultSchema>
export type CheckStatus = CheckResult['status']
export type DeviceReport = z.infer<typeof DeviceReportSchema>

const STORAGE_KEY = 'social-reps:device-check'

function emptyReport(): DeviceReport {
  return { results: {}, answers: {} }
}

function load(): DeviceReport {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyReport()
    const parsed = DeviceReportSchema.safeParse(JSON.parse(raw))
    return parsed.success ? parsed.data : emptyReport()
  } catch {
    return emptyReport()
  }
}

let report: DeviceReport = load()
const listeners = new Set<() => void>()

function commit(next: DeviceReport): void {
  report = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(report))
  } catch {
    // The report still works in memory.
  }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function recordResult(id: string, result: Omit<CheckResult, 'at'>): void {
  commit({
    ...report,
    results: { ...report.results, [id]: { ...result, at: new Date().toISOString() } },
  })
}

export function recordAnswer(id: string, answer: string): void {
  commit({ ...report, answers: { ...report.answers, [id]: answer } })
}

export function clearReport(): void {
  commit(emptyReport())
}

export function useDeviceReport(): DeviceReport {
  return useSyncExternalStore(
    subscribe,
    () => report,
    () => report,
  )
}

export function reportAsText(current: DeviceReport): string {
  return JSON.stringify(
    {
      app: { version: __APP_VERSION__, build: __BUILD_ID__ },
      generatedAt: new Date().toISOString(),
      results: current.results,
      answers: current.answers,
    },
    null,
    2,
  )
}
