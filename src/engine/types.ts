export type GridKind = 'square' | 'hex'

export interface GridPos {
  row: number
  col: number
}

export interface Cell {
  row: number
  col: number
  isMine: boolean
  isRevealed: boolean
  isFlagged: boolean
  /** Number of adjacent mines; 0 means an "empty" cell that flood-fills. */
  adjacentMines: number
}

/** What a solver/AI is allowed to see: no mine data on hidden cells. */
export interface CellView {
  row: number
  col: number
  isRevealed: boolean
  isFlagged: boolean
  /** null while the cell is hidden. */
  adjacentMines: number | null
}

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost'

export interface ModeConfig {
  rows: number
  cols: number
  mines: number
  grid: GridKind
}

/** Uniform random in [0, 1). Injectable for deterministic tests. */
export type Rng = () => number

export interface RevealOutcome {
  /** Cells newly revealed by this action, mines included. */
  revealed: Cell[]
  mineHit: boolean
}

export type FlagOutcome = 'flagged' | 'unflagged' | 'noop'

export type SolverStage = 'straightforward' | 'multibox' | 'bestguess' | 'random'

export interface SolverMove {
  type: 'reveal' | 'flag'
  pos: GridPos
  stage: SolverStage
}
