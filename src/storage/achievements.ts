import type { StatsStore } from './stats-store'

export interface Achievement {
  id: string
  title: string
  description: string
  target: number
  progress: (stats: StatsStore) => number
}

/** The original eight achievements, progress derived live from stats. */
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'win-100-easy',
    title: 'Win 100 Easy Games',
    description: 'Clear the 10×10 board a hundred times.',
    target: 100,
    progress: (stats) => stats.classic.easy.won,
  },
  {
    id: 'win-100-medium',
    title: 'Win 100 Medium Games',
    description: 'Clear the 12×12 board a hundred times.',
    target: 100,
    progress: (stats) => stats.classic.medium.won,
  },
  {
    id: 'win-100-pro',
    title: 'Win 100 Pro Games',
    description: 'Clear the 16×16 board a hundred times.',
    target: 100,
    progress: (stats) => stats.classic.pro.won,
  },
  {
    id: 'win-100-hex',
    title: 'Win 100 Hexagonal Games',
    description: 'Master the six-sided minefield.',
    target: 100,
    progress: (stats) => stats.classic.hex.won,
  },
  {
    id: 'play-100-games',
    title: 'Play 100 Games',
    description: 'Any mode counts — just keep sweeping.',
    target: 100,
    progress: (stats) => stats.totalGamesPlayed,
  },
  {
    id: 'solver-100-wins',
    title: 'Win 100 Games using Solver',
    description: 'Let the solver algorithm finish a hundred boards.',
    target: 100,
    progress: (stats) => stats.solver.easy.won + stats.solver.medium.won + stats.solver.pro.won,
  },
  {
    id: 'beat-ai-10',
    title: 'Beat AI 10 Times',
    description: 'Outscore the algorithm in Challenge AI.',
    target: 10,
    progress: (stats) => stats.challengeAi.playerWins,
  },
  {
    id: 'play-100-multiplayer',
    title: 'Play 100 Multiplayer Games',
    description: 'A hundred hot-seat duels.',
    target: 100,
    progress: (stats) => stats.multiplayer.played,
  },
]

export function achievementProgress(achievement: Achievement, stats: StatsStore): number {
  return Math.min(achievement.target, achievement.progress(stats))
}
