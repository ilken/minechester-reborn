import { neighboursOf } from './grid'
import type {
  Cell,
  CellView,
  FlagOutcome,
  GridPos,
  ModeConfig,
  RevealOutcome,
  Rng,
} from './types'

/**
 * Pure minefield state machine: mine placement, reveal cascades (flood fill
 * and chord), flagging, and completion queries. Knows nothing about turns,
 * timers, scores or the DOM — game modes wrap it.
 */
export class Board {
  readonly config: ModeConfig
  private readonly cells: Cell[][]

  constructor(config: ModeConfig, rng: Rng = Math.random, minePositions?: GridPos[]) {
    this.config = config
    this.cells = Array.from({ length: config.rows }, (_, row) =>
      Array.from({ length: config.cols }, (_, col) => ({
        row,
        col,
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        adjacentMines: 0,
      })),
    )

    if (minePositions) {
      for (const pos of minePositions) {
        this.cells[pos.row][pos.col].isMine = true
      }
    } else {
      this.plantMines(rng)
    }
    this.computeAdjacency()
  }

  private plantMines(rng: Rng): void {
    const { rows, cols, mines } = this.config
    let planted = 0
    while (planted < mines) {
      const row = Math.floor(rng() * rows)
      const col = Math.floor(rng() * cols)
      const cell = this.cells[row][col]
      if (!cell.isMine) {
        cell.isMine = true
        planted++
      }
    }
  }

  private computeAdjacency(): void {
    for (const cell of this.allCells()) {
      if (cell.isMine) continue
      cell.adjacentMines = this.neighbours(cell).filter((n) => n.isMine).length
    }
  }

  cellAt(pos: GridPos): Cell {
    return this.cells[pos.row][pos.col]
  }

  *allCells(): IterableIterator<Cell> {
    for (const row of this.cells) {
      yield* row
    }
  }

  neighbours(pos: GridPos): Cell[] {
    return neighboursOf(this.config.grid, pos, this.config.rows, this.config.cols).map(
      (n) => this.cells[n.row][n.col],
    )
  }

  /**
   * Reveal a cell, cascading flood fills from empty cells. Clicking an
   * already-revealed number whose flagged neighbours match its count
   * chord-reveals the remaining hidden neighbours (which may hit mines).
   */
  reveal(pos: GridPos): RevealOutcome {
    const target = this.cellAt(pos)
    const revealed: Cell[] = []
    const queue: Cell[] = []

    if (target.isFlagged) return { revealed, mineHit: false }

    if (target.isRevealed) {
      if (target.adjacentMines > 0) {
        const around = this.neighbours(target)
        const flagged = around.filter((n) => n.isFlagged).length
        if (flagged === target.adjacentMines) {
          queue.push(...around.filter((n) => !n.isRevealed && !n.isFlagged))
        }
      }
    } else {
      queue.push(target)
    }

    while (queue.length > 0) {
      const cell = queue.pop()!
      if (cell.isRevealed || cell.isFlagged) continue
      cell.isRevealed = true
      revealed.push(cell)
      if (!cell.isMine && cell.adjacentMines === 0) {
        // Neighbours of an empty cell are never mines, so the flood is safe.
        queue.push(...this.neighbours(cell).filter((n) => !n.isRevealed && !n.isFlagged))
      }
    }

    return { revealed, mineHit: revealed.some((cell) => cell.isMine) }
  }

  toggleFlag(pos: GridPos): FlagOutcome {
    const cell = this.cellAt(pos)
    if (cell.isRevealed) return 'noop'
    cell.isFlagged = !cell.isFlagged
    return cell.isFlagged ? 'flagged' : 'unflagged'
  }

  revealAll(): void {
    for (const cell of this.allCells()) {
      cell.isRevealed = true
    }
  }

  hiddenCount(): number {
    let count = 0
    for (const cell of this.allCells()) {
      if (!cell.isRevealed) count++
    }
    return count
  }

  flagCount(): number {
    let count = 0
    for (const cell of this.allCells()) {
      if (cell.isFlagged) count++
    }
    return count
  }

  /** Classic win: only the mines remain hidden. */
  isCleared(): boolean {
    return this.hiddenCount() === this.config.mines
  }

  /** Versus completion: every cell is either revealed or flagged. */
  isFullyResolved(): boolean {
    for (const cell of this.allCells()) {
      if (!cell.isRevealed && !cell.isFlagged) return false
    }
    return true
  }

  /** Solver-safe projection: hidden cells expose no mine information. */
  view(): CellView[][] {
    return this.cells.map((row) =>
      row.map((cell) => ({
        row: cell.row,
        col: cell.col,
        isRevealed: cell.isRevealed,
        isFlagged: cell.isFlagged,
        adjacentMines: cell.isRevealed ? cell.adjacentMines : null,
      })),
    )
  }
}
