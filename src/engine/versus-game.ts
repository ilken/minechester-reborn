import { Board } from './board'
import { MODES } from './modes'
import type { GridPos, ModeConfig, Rng } from './types'

export type PlayerIndex = 0 | 1

export interface ScoreDelta {
  player: PlayerIndex
  points: number
  /** Monotonic id so the UI can re-trigger the float animation. */
  seq: number
}

export const REVEAL_NUMBER_POINTS = 100
export const REVEAL_EMPTY_POINTS = 100
export const MINE_PENALTY = -100
export const CORRECT_FLAG_POINTS = 500
export const WRONG_FLAG_PENALTY = -500

/**
 * Turn-based scoring rules from the original Multiplayer / Challenge AI
 * modes (20×20, 99 mines): safe moves keep your turn and score points;
 * revealing a mine or placing a wrong flag costs points and the turn.
 * The board is played to exhaustion — every cell revealed or flagged —
 * then the higher score wins.
 */
export class VersusGame {
  readonly board: Board
  scores: [number, number] = [0, 0]
  turn: PlayerIndex = 0
  finished = false
  lastDelta: ScoreDelta | null = null
  private deltaSeq = 0

  constructor(options: { config?: ModeConfig; rng?: Rng; minePositions?: GridPos[] } = {}) {
    this.board = new Board(
      options.config ?? MODES.versus,
      options.rng ?? Math.random,
      options.minePositions,
    )
  }

  get minesRemaining(): number {
    let resolvedMines = 0
    for (const cell of this.board.allCells()) {
      if (cell.isMine && (cell.isRevealed || cell.isFlagged)) resolvedMines++
    }
    return this.board.config.mines - resolvedMines
  }

  /** Winner index, or null for a draw ("Noob Draw"). */
  get winner(): PlayerIndex | null {
    if (this.scores[0] === this.scores[1]) return null
    return this.scores[0] > this.scores[1] ? 0 : 1
  }

  reveal(pos: GridPos): void {
    if (this.finished) return
    const cell = this.board.cellAt(pos)
    if (cell.isRevealed && cell.adjacentMines === 0) return

    const outcome = this.board.reveal(pos)
    if (outcome.revealed.length === 0) return

    let points = 0
    for (const revealed of outcome.revealed) {
      if (revealed.isMine) points += MINE_PENALTY
      else if (revealed.adjacentMines > 0) points += revealed.adjacentMines * REVEAL_NUMBER_POINTS
      else points += REVEAL_EMPTY_POINTS
    }
    this.applyScore(points)

    if (this.checkFinished()) return
    if (outcome.mineHit) this.passTurn()
  }

  /**
   * Flag a hidden cell: +500 when it is a mine; a wrong flag costs 500,
   * is removed immediately and forfeits the turn. Unflagging is free.
   */
  toggleFlag(pos: GridPos): void {
    if (this.finished) return
    const cell = this.board.cellAt(pos)
    if (cell.isRevealed) return

    if (cell.isFlagged) {
      this.board.toggleFlag(pos)
      return
    }

    if (cell.isMine) {
      this.board.toggleFlag(pos)
      this.applyScore(CORRECT_FLAG_POINTS)
      this.checkFinished()
    } else {
      this.applyScore(WRONG_FLAG_PENALTY)
      this.passTurn()
    }
  }

  private applyScore(points: number): void {
    this.scores[this.turn] = Math.max(0, this.scores[this.turn] + points)
    this.lastDelta = { player: this.turn, points, seq: this.deltaSeq++ }
  }

  private passTurn(): void {
    this.turn = this.turn === 0 ? 1 : 0
  }

  private checkFinished(): boolean {
    if (this.board.isFullyResolved() && this.minesRemaining === 0) {
      this.finished = true
      return true
    }
    return false
  }
}
