// Microphone and camera capture with a feature-detected MIME type.
// Safari records MP4/AAC (and WebM/Opus since 18.4); order reflects playback compatibility.

export type CaptureKind = 'audio' | 'video'

export const AUDIO_MIME_CANDIDATES = [
  'audio/mp4;codecs=mp4a.40.2',
  'audio/mp4',
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/ogg;codecs=opus',
] as const

export const VIDEO_MIME_CANDIDATES = [
  'video/mp4;codecs=avc1,mp4a.40.2',
  'video/mp4',
  'video/webm;codecs=vp9,opus',
  'video/webm',
] as const

export interface CaptureResult {
  blob: Blob
  mimeType: string
  durationMs: number
}

export function isCaptureSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices?.getUserMedia === 'function' &&
    typeof MediaRecorder !== 'undefined'
  )
}

function isTypeSupported(type: string): boolean {
  try {
    return typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(type)
  } catch {
    return false
  }
}

export function pickMimeType(candidates: readonly string[]): string | undefined {
  return candidates.find(isTypeSupported)
}

export function mimeSupportTable(candidates: readonly string[]): Record<string, boolean> {
  return Object.fromEntries(candidates.map((type) => [type, isTypeSupported(type)]))
}

function stopTracks(stream: MediaStream): void {
  for (const track of stream.getTracks()) track.stop()
}

/** One recording session. Always call stop() or cancel() so the mic indicator turns off. */
export class MediaCapture {
  readonly kind: CaptureKind
  readonly stream: MediaStream
  private readonly recorder: MediaRecorder
  private readonly chunks: Blob[] = []
  private readonly startedAt: number

  private constructor(kind: CaptureKind, stream: MediaStream, recorder: MediaRecorder) {
    this.kind = kind
    this.stream = stream
    this.recorder = recorder
    this.recorder.addEventListener('dataavailable', (event) => {
      if (event.data.size > 0) this.chunks.push(event.data)
    })
    this.startedAt = performance.now()
    // A timeslice keeps chunks flowing, so a backgrounded app loses at most a second.
    this.recorder.start(1000)
  }

  static async start(kind: CaptureKind): Promise<MediaCapture> {
    const constraints: MediaStreamConstraints =
      kind === 'audio'
        ? { audio: { echoCancellation: true, noiseSuppression: true } }
        : {
            audio: true,
            video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 1280 } },
          }
    const stream = await navigator.mediaDevices.getUserMedia(constraints)
    const mimeType = pickMimeType(kind === 'audio' ? AUDIO_MIME_CANDIDATES : VIDEO_MIME_CANDIDATES)
    const bitrate: MediaRecorderOptions =
      kind === 'audio' ? { audioBitsPerSecond: 64_000 } : { videoBitsPerSecond: 1_500_000 }
    try {
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType, ...bitrate } : bitrate)
      return new MediaCapture(kind, stream, recorder)
    } catch (error) {
      stopTracks(stream)
      throw error
    }
  }

  stop(): Promise<CaptureResult> {
    return new Promise((resolve, reject) => {
      const finish = () => {
        stopTracks(this.stream)
        const type =
          this.recorder.mimeType ||
          this.chunks[0]?.type ||
          (this.kind === 'audio' ? 'audio/mp4' : 'video/mp4')
        resolve({
          blob: new Blob(this.chunks, { type }),
          mimeType: type,
          durationMs: performance.now() - this.startedAt,
        })
      }
      if (this.recorder.state === 'inactive') {
        finish()
        return
      }
      this.recorder.addEventListener('stop', finish, { once: true })
      this.recorder.addEventListener(
        'error',
        () => {
          stopTracks(this.stream)
          reject(new Error('Recording failed'))
        },
        { once: true },
      )
      this.recorder.stop()
    })
  }

  cancel(): void {
    try {
      if (this.recorder.state !== 'inactive') this.recorder.stop()
    } catch {
      // Already stopped.
    }
    stopTracks(this.stream)
  }
}
