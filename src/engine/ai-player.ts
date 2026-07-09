import { Solver } from './solver'
import type { CellView, GridKind, Rng, SolverMove } from './types'

export type AiDifficulty = 'easy' | 'pro'

/**
 * The Challenge AI opponent. Easy plays single-number logic and otherwise
 * guesses randomly; Pro adds the multibox subset rule and probability-based
 * best guesses. Both see only the CellView projection — no peeking.
 */
export class AiPlayer {
  readonly difficulty: AiDifficulty
  private readonly solver: Solver

  constructor(
    difficulty: AiDifficulty,
    grid: GridKind,
    totalMines: number,
    rng: Rng = Math.random,
  ) {
    this.difficulty = difficulty
    this.solver = new Solver(grid, totalMines, rng)
  }

  nextMove(view: CellView[][]): SolverMove | null {
    const move = this.solver.nextMove(view)
    if (!move) return null
    if (this.difficulty === 'easy' && (move.stage === 'multibox' || move.stage === 'bestguess')) {
      return this.solver.randomMove(view)
    }
    return move
  }
}
