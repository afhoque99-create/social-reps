import { isRouteErrorResponse, useRouteError } from 'react-router'
import { Button } from '../ui/Button'

export function RouteError() {
  const error = useRouteError()
  const detail = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Unknown error'

  return (
    <main className="mx-auto max-w-lg px-safe pt-safe py-10">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-ink-muted">
        Your data is safe on this device. Reloading usually fixes this, especially right after an
        update.
      </p>
      <pre className="mt-4 overflow-auto rounded-xl bg-surface-2 p-3 text-sm whitespace-pre-wrap">
        {detail}
      </pre>
      <Button className="mt-6" onClick={() => window.location.reload()}>
        Reload
      </Button>
    </main>
  )
}

export function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-10">
      <h1 className="text-2xl font-bold">Nothing here</h1>
      <p className="mt-2 text-ink-muted">That screen doesn’t exist (yet).</p>
      <a className="tap mt-4 inline-flex items-center font-semibold text-accent" href="#/today">
        Go to Today
      </a>
    </div>
  )
}

export function Loading() {
  return <output className="block py-10 text-center text-ink-muted">Loading…</output>
}
