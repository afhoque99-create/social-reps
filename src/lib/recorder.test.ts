import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  AUDIO_MIME_CANDIDATES,
  isCaptureSupported,
  mimeSupportTable,
  pickMimeType,
} from './recorder'

function stubMediaRecorder(supported: string[]) {
  vi.stubGlobal('MediaRecorder', { isTypeSupported: (type: string) => supported.includes(type) })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('pickMimeType', () => {
  it('prefers MP4/AAC, which is what iPhone records', () => {
    stubMediaRecorder(['audio/mp4', 'audio/webm;codecs=opus'])
    expect(pickMimeType(AUDIO_MIME_CANDIDATES)).toBe('audio/mp4')
  })

  it('falls back to WebM/Opus where MP4 is unsupported', () => {
    stubMediaRecorder(['audio/webm;codecs=opus', 'audio/webm'])
    expect(pickMimeType(AUDIO_MIME_CANDIDATES)).toBe('audio/webm;codecs=opus')
  })

  it('returns undefined without MediaRecorder', () => {
    vi.stubGlobal('MediaRecorder', undefined)
    expect(pickMimeType(AUDIO_MIME_CANDIDATES)).toBeUndefined()
    expect(isCaptureSupported()).toBe(false)
  })
})

describe('mimeSupportTable', () => {
  it('reports every candidate', () => {
    stubMediaRecorder(['audio/mp4'])
    const table = mimeSupportTable(AUDIO_MIME_CANDIDATES)
    expect(Object.keys(table)).toHaveLength(AUDIO_MIME_CANDIDATES.length)
    expect(table['audio/mp4']).toBe(true)
    expect(table['audio/webm']).toBe(false)
  })
})
