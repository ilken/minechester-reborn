import { useSyncExternalStore } from 'react'

import { type StatsStore, statsStore } from '@/storage/stats-store'

export function useStats(): StatsStore {
  return useSyncExternalStore(statsStore.subscribe, statsStore.getSnapshot)
}
