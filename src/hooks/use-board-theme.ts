import { useCallback, useEffect, useSyncExternalStore } from 'react'

import { type BoardTheme, settingsStore } from '@/storage/settings-store'

export function useBoardTheme(): [BoardTheme, (theme: BoardTheme) => void] {
  const settings = useSyncExternalStore(settingsStore.subscribe, settingsStore.getSnapshot)

  useEffect(() => {
    document.documentElement.dataset.boardTheme = settings.boardTheme
  }, [settings.boardTheme])

  const setTheme = useCallback((boardTheme: BoardTheme) => {
    settingsStore.update((previous) => ({ ...previous, boardTheme }))
  }, [])

  return [settings.boardTheme, setTheme]
}
