import { useCallback, useEffect, useRef, useState } from 'react'
import { isCaptureSupported, MediaCapture, type CaptureResult } from '../lib/recorder'

export type RecorderState =
  | { status: 'idle' }
  | { status: 'starting' }
  | { status: 'recording' }
  | { status: 'done'; result: CaptureResult }
  | { status: 'error'; message: string }

function describe(error: unknown): string {
  if (error instanceof DOMException && error.name === 'NotAllowedError') {
    return 'Microphone access was declined. You can still do this without recording.'
  }
  if (error instanceof DOMException && error.name === 'NotFoundError') {
    return 'No microphone was found. You can still do this without recording.'
  }
  return 'Recording didn’t start. You can still do this without recording.'
}

/** Audio recording for one drill. The mic is only requested from a tap, never on load. */
export function useRecorder() {
  const captureRef = useRef<MediaCapture | null>(null)
  const [state, setState] = useState<RecorderState>({ status: 'idle' })

  const start = useCallback(async (): Promise<boolean> => {
    if (!isCaptureSupported()) {
      setState({ status: 'error', message: 'Recording isn’t available in this browser.' })
      return false
    }
    setState({ status: 'starting' })
    try {
      captureRef.current = await MediaCapture.start('audio')
      setState({ status: 'recording' })
      return true
    } catch (error) {
      setState({ status: 'error', message: describe(error) })
      return false
    }
  }, [])

  const stop = useCallback(async (): Promise<CaptureResult | undefined> => {
    const capture = captureRef.current
    if (!capture) return undefined
    captureRef.current = null
    try {
      const result = await capture.stop()
      setState({ status: 'done', result })
      return result
    } catch {
      setState({ status: 'error', message: 'The recording couldn’t be saved.' })
      return undefined
    }
  }, [])

  const reset = useCallback(() => {
    captureRef.current?.cancel()
    captureRef.current = null
    setState({ status: 'idle' })
  }, [])

  // Leaving the screen always turns the microphone off.
  useEffect(() => () => captureRef.current?.cancel(), [])

  return { state, start, stop, reset, supported: isCaptureSupported() }
}
