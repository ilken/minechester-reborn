import { Board } from './board'
import type { FlagOutcome, GameStatus, GridPos, ModeConfig, RevealOutcome, Rng } from './types'

/**
 * Single-player rules shared by Easy/Medium/Pro and Hexagonal: reveal until
 * only mines stay hidden; any mine ends the game and exposes the board.
 */
export class ClassicGame {
  readonly board: Board
  status: GameStatus = 'idle'

  constructor(config: ModeConfig, rng: Rng = Math.random, minePositions?: GridPos[]) {
    this.board = new Board(config, rng, minePositions)
  }

  get minesRemaining(): number {
    return Math.max(0, this.board.config.mines - this.board.flagCount())
  }

  get isOver(): boolean {
    return this.status === 'won' || this.status === 'lost'
  }

  reveal(pos: GridPos): RevealOutcome {
    if (this.isOver) return { revealed: [], mineHit: false }
    if (this.status === 'idle') this.status = 'playing'

    const outcome = this.board.reveal(pos)
    if (outcome.mineHit) {
      this.status = 'lost'
      this.board.revealAll()
    } else if (this.board.isCleared()) {
      this.status = 'won'
    }
    return outcome
  }

  toggleFlag(pos: GridPos): FlagOutcome {
    if (this.isOver) return 'noop'
    if (this.status === 'idle') this.status = 'playing'
    return this.board.toggleFlag(pos)
  }
}
