/** Seconds with hundredths, like the original timer: 12.34 */
export function formatTime(ms: number): string {
  return (ms / 1000).toFixed(2)
}

export function formatBestTime(ms: number | null): string {
  return ms === null ? '—' : `${formatTime(ms)}s`
}
