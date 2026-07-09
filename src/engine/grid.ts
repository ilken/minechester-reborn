import type { GridKind, GridPos } from './types'

const SQUARE_OFFSETS: ReadonlyArray<readonly [number, number]> = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
]

/**
 * Offset hex rows (pointy-top, odd rows shifted right), matching the
 * original game's layout: even rows neighbour (r±1, c-1..c),
 * odd rows neighbour (r±1, c..c+1), plus (r, c±1).
 */
const HEX_EVEN_OFFSETS: ReadonlyArray<readonly [number, number]> = [
  [-1, -1],
  [-1, 0],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
]

const HEX_ODD_OFFSETS: ReadonlyArray<readonly [number, number]> = [
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, 0],
  [1, 1],
]

export function neighboursOf(grid: GridKind, pos: GridPos, rows: number, cols: number): GridPos[] {
  const offsets =
    grid === 'square' ? SQUARE_OFFSETS : pos.row % 2 === 0 ? HEX_EVEN_OFFSETS : HEX_ODD_OFFSETS

  const result: GridPos[] = []
  for (const [dRow, dCol] of offsets) {
    const row = pos.row + dRow
    const col = pos.col + dCol
    if (row >= 0 && row < rows && col >= 0 && col < cols) {
      result.push({ row, col })
    }
  }
  return result
}
