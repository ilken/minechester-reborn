import { describe, expect, it } from 'vitest'

import { Board } from '../board'
import type { ModeConfig } from '../types'

const config4: ModeConfig = { rows: 4, cols: 4, mines: 1, grid: 'square' }

const boardWithMineAtOrigin = () => new Board(config4, Math.random, [{ row: 0, col: 0 }])

describe('Board', () => {
  it('computes adjacency counts around mines', () => {
    const board = boardWithMineAtOrigin()
    expect(board.cellAt({ row: 0, col: 1 }).adjacentMines).toBe(1)
    expect(board.cellAt({ row: 1, col: 1 }).adjacentMines).toBe(1)
    expect(board.cellAt({ row: 2, col: 2 }).adjacentMines).toBe(0)
  })

  it('flood-fills from empty cells and stops at numbers', () => {
    const board = boardWithMineAtOrigin()
    const outcome = board.reveal({ row: 3, col: 3 })

    expect(outcome.mineHit).toBe(false)
    // Everything except the mine is revealed: numbers border the flood.
    expect(outcome.revealed).toHaveLength(15)
    expect(board.cellAt({ row: 0, col: 0 }).isRevealed).toBe(false)
    expect(board.isCleared()).toBe(true)
  })

  it('does not reveal flagged cells', () => {
    const board = boardWithMineAtOrigin()
    board.toggleFlag({ row: 3, col: 3 })
    expect(board.reveal({ row: 3, col: 3 }).revealed).toHaveLength(0)
  })

  it('chord-reveals hidden neighbours when flags match the count', () => {
    const board = boardWithMineAtOrigin()
    board.reveal({ row: 1, col: 1 })
    expect(board.cellAt({ row: 1, col: 1 }).isRevealed).toBe(true)

    board.toggleFlag({ row: 0, col: 0 })
    const outcome = board.reveal({ row: 1, col: 1 })

    expect(outcome.mineHit).toBe(false)
    expect(board.cellAt({ row: 0, col: 1 }).isRevealed).toBe(true)
    expect(board.cellAt({ row: 1, col: 0 }).isRevealed).toBe(true)
  })

  it('chording into a wrongly flagged board hits the mine', () => {
    const board = boardWithMineAtOrigin()
    board.reveal({ row: 1, col: 1 })
    board.toggleFlag({ row: 0, col: 1 }) // wrong flag
    const outcome = board.reveal({ row: 1, col: 1 })

    expect(outcome.mineHit).toBe(true)
    expect(board.cellAt({ row: 0, col: 0 }).isRevealed).toBe(true)
  })

  it('plants exactly the configured number of mines', () => {
    const board = new Board({ rows: 10, cols: 10, mines: 25, grid: 'square' })
    let mines = 0
    for (const cell of board.allCells()) {
      if (cell.isMine) mines++
    }
    expect(mines).toBe(25)
  })

  it('hides mine data from the solver view', () => {
    const board = boardWithMineAtOrigin()
    board.reveal({ row: 3, col: 3 })
    const view = board.view()

    expect(view[0][0].adjacentMines).toBeNull()
    expect(view[0][0]).not.toHaveProperty('isMine')
    expect(view[1][1].adjacentMines).toBe(1)
  })

  it('flood-fills across hex adjacency', () => {
    const board = new Board({ rows: 3, cols: 3, mines: 1, grid: 'hex' }, Math.random, [
      { row: 0, col: 0 },
    ])
    const outcome = board.reveal({ row: 2, col: 2 })
    expect(outcome.mineHit).toBe(false)
    expect(board.cellAt({ row: 0, col: 0 }).isRevealed).toBe(false)
    expect(board.isCleared()).toBe(true)
  })
})
