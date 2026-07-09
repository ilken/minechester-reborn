import { neighboursOf } from './grid'
import type { CellView, GridKind, GridPos, Rng, SolverMove } from './types'

interface Constraint {
  cell: CellView
  /** Hidden, unflagged neighbours this number constrains. */
  hidden: CellView[]
  /** Mines still unaccounted for around this number. */
  remaining: number
}

/**
 * Deduction engine used both for the classic-mode "watch it play" solver and
 * as the brain of the Challenge AI. It works exclusively on a CellView
 * projection — hidden cells carry no mine information — so it can never
 * cheat the way the 2014 "Pro" AI did.
 *
 * Stages, in order of preference:
 *  - straightforward: single-number logic (all-safe / all-mines neighbours)
 *  - multibox: subset rule between overlapping number constraints
 *  - bestguess: lowest estimated mine probability among hidden cells
 */
export class Solver {
  private readonly grid: GridKind
  private readonly totalMines: number
  private readonly rng: Rng

  constructor(grid: GridKind, totalMines: number, rng: Rng = Math.random) {
    this.grid = grid
    this.totalMines = totalMines
    this.rng = rng
  }

  /** All moves from the first stage that produces any, or a lone guess. */
  nextMoves(view: CellView[][]): SolverMove[] {
    if (!this.hasRevealedCell(view)) {
      const guess = this.randomMove(view)
      return guess ? [guess] : []
    }

    const constraints = this.buildConstraints(view)

    const straightforward = this.straightforwardMoves(constraints)
    if (straightforward.length > 0) return straightforward

    const multibox = this.multiboxMoves(constraints)
    if (multibox.length > 0) return multibox

    const guess = this.bestGuessMove(view, constraints)
    return guess ? [guess] : []
  }

  /** Single move for turn-based play. */
  nextMove(view: CellView[][]): SolverMove | null {
    return this.nextMoves(view)[0] ?? null
  }

  randomMove(view: CellView[][]): SolverMove | null {
    const candidates: GridPos[] = []
    for (const row of view) {
      for (const cell of row) {
        if (!cell.isRevealed && !cell.isFlagged) candidates.push(cell)
      }
    }
    if (candidates.length === 0) return null
    const pos = candidates[Math.floor(this.rng() * candidates.length)]
    return { type: 'reveal', pos: { row: pos.row, col: pos.col }, stage: 'random' }
  }

  private hasRevealedCell(view: CellView[][]): boolean {
    return view.some((row) => row.some((cell) => cell.isRevealed))
  }

  private buildConstraints(view: CellView[][]): Constraint[] {
    const rows = view.length
    const cols = view[0].length
    const constraints: Constraint[] = []

    for (const row of view) {
      for (const cell of row) {
        if (!cell.isRevealed || cell.adjacentMines === null || cell.adjacentMines === 0) continue
        const neighbours = neighboursOf(this.grid, cell, rows, cols).map((n) => view[n.row][n.col])
        const hidden = neighbours.filter((n) => !n.isRevealed && !n.isFlagged)
        if (hidden.length === 0) continue
        const flagged = neighbours.filter((n) => n.isFlagged).length
        constraints.push({ cell, hidden, remaining: cell.adjacentMines - flagged })
      }
    }
    return constraints
  }

  private straightforwardMoves(constraints: Constraint[]): SolverMove[] {
    const moves = new Map<string, SolverMove>()
    for (const { hidden, remaining } of constraints) {
      if (remaining <= 0) {
        for (const cell of hidden) {
          moves.set(keyOf(cell), { type: 'reveal', pos: posOf(cell), stage: 'straightforward' })
        }
      } else if (hidden.length === remaining) {
        for (const cell of hidden) {
          moves.set(keyOf(cell), { type: 'flag', pos: posOf(cell), stage: 'straightforward' })
        }
      }
    }
    return [...moves.values()]
  }

  /**
   * Subset rule: when constraint A's hidden cells all lie inside B's, the
   * cells only in B carry B.remaining − A.remaining mines. If that difference
   * is zero they are safe; if it equals their count they are all mines.
   */
  private multiboxMoves(constraints: Constraint[]): SolverMove[] {
    const moves = new Map<string, SolverMove>()

    for (const a of constraints) {
      const aKeys = new Set(a.hidden.map(keyOf))
      for (const b of constraints) {
        if (a === b || b.hidden.length <= a.hidden.length) continue
        if (!a.hidden.every((cell) => b.hidden.some((other) => keyOf(other) === keyOf(cell))))
          continue

        const outside = b.hidden.filter((cell) => !aKeys.has(keyOf(cell)))
        const minesOutside = b.remaining - a.remaining
        if (minesOutside === 0) {
          for (const cell of outside) {
            moves.set(keyOf(cell), { type: 'reveal', pos: posOf(cell), stage: 'multibox' })
          }
        } else if (minesOutside === outside.length) {
          for (const cell of outside) {
            moves.set(keyOf(cell), { type: 'flag', pos: posOf(cell), stage: 'multibox' })
          }
        }
      }
    }
    return [...moves.values()]
  }

  /**
   * The stage the 2014 game never finished: estimate each hidden cell's mine
   * probability (max over adjacent constraints, else the global mine density)
   * and reveal the least likely.
   */
  private bestGuessMove(view: CellView[][], constraints: Constraint[]): SolverMove | null {
    const hidden: CellView[] = []
    let flagCount = 0
    for (const row of view) {
      for (const cell of row) {
        if (cell.isFlagged) flagCount++
        else if (!cell.isRevealed) hidden.push(cell)
      }
    }
    if (hidden.length === 0) return null

    const baseProbability = Math.max(0, this.totalMines - flagCount) / hidden.length
    const probabilities = new Map<string, number>()
    for (const { hidden: cells, remaining } of constraints) {
      const local = Math.max(0, remaining) / cells.length
      for (const cell of cells) {
        const key = keyOf(cell)
        probabilities.set(key, Math.max(probabilities.get(key) ?? 0, local))
      }
    }

    let best = hidden[0]
    let bestProbability = Number.POSITIVE_INFINITY
    for (const cell of hidden) {
      const probability = probabilities.get(keyOf(cell)) ?? baseProbability
      if (probability < bestProbability) {
        bestProbability = probability
        best = cell
      }
    }
    return { type: 'reveal', pos: posOf(best), stage: 'bestguess' }
  }
}

function keyOf(pos: GridPos): string {
  return `${pos.row}:${pos.col}`
}

function posOf(cell: CellView): GridPos {
  return { row: cell.row, col: cell.col }
}
