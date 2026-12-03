// Speech recognition is a bonus, never a requirement: iOS Home Screen apps don't support it
// (WebKit bug 225298), and where it exists it may send audio to Apple or Google servers.

interface RecognitionResultEvent {
  readonly results: ArrayLike<ArrayLike<{ readonly transcript: string }>>
}

interface RecognitionErrorEvent {
  readonly error: string
}

interface SpeechRecognitionLike {
  lang: string
  interimResults: boolean
  continuous: boolean
  start(): void
  stop(): void
  addEventListener(type: 'result', listener: (event: RecognitionResultEvent) => void): void
  addEventListener(type: 'error', listener: (event: RecognitionErrorEvent) => void): void
  addEventListener(type: 'end', listener: () => void): void
}

type RecognitionConstructor = new () => SpeechRecognitionLike

// TypeScript's DOM library doesn't describe the Web Speech recognition API yet.
declare global {
  interface Window {
    SpeechRecognition?: RecognitionConstructor
    webkitSpeechRecognition?: RecognitionConstructor
  }
}

export function getSpeechRecognition(): RecognitionConstructor | undefined {
  if (typeof window === 'undefined') return undefined
  return window.SpeechRecognition ?? window.webkitSpeechRecognition
}

export interface RecognitionProbe {
  available: boolean
  transcript?: string
  error?: string
}

/** Listens briefly and reports what happened. Only call after the user opts in. */
export function probeSpeechRecognition(listenMs = 5000): Promise<RecognitionProbe> {
  const Recognition = getSpeechRecognition()
  if (!Recognition) return Promise.resolve({ available: false, error: 'not-implemented' })

  return new Promise((resolve) => {
    const recognition = new Recognition()
    let transcript = ''
    let error: string | undefined
    let settled = false
    let timer: ReturnType<typeof setTimeout> | undefined

    const settle = () => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve({ available: !error, transcript: transcript.trim(), ...(error ? { error } : {}) })
    }

    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.continuous = true
    recognition.addEventListener('result', (event) => {
      transcript = Array.from(event.results, (result) => result[0]?.transcript ?? '').join(' ')
    })
    recognition.addEventListener('error', (event) => {
      error = event.error
    })
    recognition.addEventListener('end', settle)

    timer = setTimeout(() => {
      try {
        recognition.stop()
      } catch {
        settle()
      }
    }, listenMs)

    try {
      recognition.start()
    } catch (startError) {
      error = startError instanceof Error ? startError.message : 'start-failed'
      settle()
    }
  })
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

/** Reads text aloud with the device voice. Resolves when speech ends or fails. */
export function speak(text: string): Promise<{ ok: boolean; voices: number; error?: string }> {
  if (!isSpeechSynthesisSupported()) {
    return Promise.resolve({ ok: false, voices: 0, error: 'unsupported' })
  }
  return new Promise((resolve) => {
    const synth = window.speechSynthesis
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    utterance.addEventListener('end', () => resolve({ ok: true, voices: synth.getVoices().length }))
    utterance.addEventListener('error', (event) =>
      resolve({ ok: false, voices: synth.getVoices().length, error: event.error }),
    )
    synth.cancel()
    synth.speak(utterance)
  })
}
