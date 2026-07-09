import type { ClassicModeId } from '@/engine/modes'

import { createLocalStore } from './local-store'

export type StatsModeId = ClassicModeId | 'hex'

export interface ModeStats {
  bestTimeMs: number | null
  played: number
  won: number
  lost: number
}

export interface ChallengeAiStats {
  bestTimeMs: number | null
  played: number
  playerWins: number
  aiWins: number
}

/**
 * Web port of the original `Windows.Storage` stat keys: per-mode best
 * time + win/loss counters, separate buckets for solver-finished games
 * ("AIEasy"… in 2014), Challenge AI results, and multiplayer sessions.
 */
export interface StatsStore {
  version: 1
  totalGamesPlayed: number
  classic: Record<StatsModeId, ModeStats>
  solver: Record<ClassicModeId, ModeStats>
  challengeAi: ChallengeAiStats
  multiplayer: { played: number }
}

const EMPTY_MODE: ModeStats = { bestTimeMs: null, played: 0, won: 0, lost: 0 }

export const EMPTY_STATS: StatsStore = {
  version: 1,
  totalGamesPlayed: 0,
  classic: { easy: EMPTY_MODE, medium: EMPTY_MODE, pro: EMPTY_MODE, hex: EMPTY_MODE },
  solver: { easy: EMPTY_MODE, medium: EMPTY_MODE, pro: EMPTY_MODE },
  challengeAi: { bestTimeMs: null, played: 0, playerWins: 0, aiWins: 0 },
  multiplayer: { played: 0 },
}

export const statsStore = createLocalStore<StatsStore>('minechester/stats', EMPTY_STATS)

function withResult(stats: ModeStats, won: boolean, timeMs: number): ModeStats {
  return {
    bestTimeMs:
      won && (stats.bestTimeMs === null || timeMs < stats.bestTimeMs) ? timeMs : stats.bestTimeMs,
    played: stats.played + 1,
    won: stats.won + (won ? 1 : 0),
    lost: stats.lost + (won ? 0 : 1),
  }
}

export function recordClassicResult(
  mode: StatsModeId,
  won: boolean,
  timeMs: number,
  viaSolver: boolean,
): void {
  statsStore.update((stats) => {
    const next = { ...stats, totalGamesPlayed: stats.totalGamesPlayed + 1 }
    if (viaSolver && mode !== 'hex') {
      next.solver = { ...stats.solver, [mode]: withResult(stats.solver[mode], won, timeMs) }
    } else {
      next.classic = { ...stats.classic, [mode]: withResult(stats.classic[mode], won, timeMs) }
    }
    return next
  })
}

export function recordChallengeAiResult(playerWon: boolean, draw: boolean, timeMs: number): void {
  statsStore.update((stats) => ({
    ...stats,
    totalGamesPlayed: stats.totalGamesPlayed + 1,
    challengeAi: {
      bestTimeMs:
        stats.challengeAi.bestTimeMs === null || timeMs < stats.challengeAi.bestTimeMs
          ? timeMs
          : stats.challengeAi.bestTimeMs,
      played: stats.challengeAi.played + 1,
      playerWins: stats.challengeAi.playerWins + (playerWon && !draw ? 1 : 0),
      aiWins: stats.challengeAi.aiWins + (!playerWon && !draw ? 1 : 0),
    },
  }))
}

export function recordMultiplayerGame(): void {
  statsStore.update((stats) => ({
    ...stats,
    totalGamesPlayed: stats.totalGamesPlayed + 1,
    multiplayer: { played: stats.multiplayer.played + 1 },
  }))
}
