import type { ModeConfig } from './types'

/** Board configurations preserved from the 2014 original. */
export const MODES = {
  easy: { rows: 10, cols: 10, mines: 5, grid: 'square' },
  medium: { rows: 12, cols: 12, mines: 20, grid: 'square' },
  pro: { rows: 16, cols: 16, mines: 40, grid: 'square' },
  versus: { rows: 20, cols: 20, mines: 99, grid: 'square' },
  hex: { rows: 17, cols: 17, mines: 40, grid: 'hex' },
} as const satisfies Record<string, ModeConfig>

export type ClassicModeId = 'easy' | 'medium' | 'pro'
export type ModeId = keyof typeof MODES

export const CLASSIC_MODES: ClassicModeId[] = ['easy', 'medium', 'pro']

export function isClassicMode(value: string): value is ClassicModeId {
  return (CLASSIC_MODES as string[]).includes(value)
}
