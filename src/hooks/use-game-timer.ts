import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Hundredths game clock. `start` is idempotent (first move starts it);
 * `stop` freezes the final elapsed value for score recording.
 */
export function useGameTimer() {
  const [elapsedMs, setElapsedMs] = useState(0)
  const startedAtRef = useRef<number | null>(null)
  const intervalRef = useRef<number | null>(null)

  const clear = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const start = useCallback(() => {
    if (startedAtRef.current !== null) return
    startedAtRef.current = performance.now()
    intervalRef.current = window.setInterval(() => {
      setElapsedMs(performance.now() - startedAtRef.current!)
    }, 33)
  }, [])

  const stop = useCallback((): number => {
    clear()
    if (startedAtRef.current === null) return 0
    const finalMs = performance.now() - startedAtRef.current
    setElapsedMs(finalMs)
    return finalMs
  }, [])

  const reset = useCallback(() => {
    clear()
    startedAtRef.current = null
    setElapsedMs(0)
  }, [])

  useEffect(() => clear, [])

  return { elapsedMs, start, stop, reset }
}
