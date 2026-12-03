// File hand-off. iOS Home Screen apps handle downloads poorly (WebKit bug 290847),
// so the share sheet comes first and a download link is the fallback.

export type ShareOutcome = 'shared' | 'cancelled' | 'unsupported' | 'failed'

export function canShareFiles(files: File[]): boolean {
  try {
    return typeof navigator.canShare === 'function' && navigator.canShare({ files })
  } catch {
    return false
  }
}

/** Must be called directly from a tap handler: Safari requires a fresh user gesture. */
export async function shareFiles(
  files: File[],
  data: { title?: string; text?: string } = {},
): Promise<ShareOutcome> {
  if (typeof navigator.share !== 'function' || !canShareFiles(files)) return 'unsupported'
  try {
    await navigator.share({ ...data, files })
    return 'shared'
  } catch (error) {
    return error instanceof DOMException && error.name === 'AbortError' ? 'cancelled' : 'failed'
  }
}

export function downloadFile(file: Blob, filename: string): void {
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.rel = 'noopener'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

export async function shareOrDownload(
  file: File,
  data: { title?: string; text?: string } = {},
): Promise<'shared' | 'cancelled' | 'downloaded'> {
  const outcome = await shareFiles([file], data)
  if (outcome === 'shared' || outcome === 'cancelled') return outcome
  downloadFile(file, file.name)
  return 'downloaded'
}
