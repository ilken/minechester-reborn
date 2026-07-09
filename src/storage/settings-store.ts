import { createLocalStore } from './local-store'

export const BOARD_THEMES = ['classic', 'manchester', 'london', 'cyprus'] as const
export type BoardTheme = (typeof BOARD_THEMES)[number]

export const BOARD_THEME_LABELS: Record<BoardTheme, string> = {
  classic: 'Classic',
  manchester: 'Manchester',
  london: 'London',
  cyprus: 'Cyprus',
}

export interface SettingsStore {
  version: 1
  boardTheme: BoardTheme
}

export const EMPTY_SETTINGS: SettingsStore = { version: 1, boardTheme: 'classic' }

export const settingsStore = createLocalStore<SettingsStore>('minechester/settings', EMPTY_SETTINGS)
