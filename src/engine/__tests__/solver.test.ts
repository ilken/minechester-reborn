import { describe, expect, it } from 'vitest'

import { AiPlayer } from '../ai-player'
import { Board } from '../board'
import { Solver } from '../solver'
import type { ModeConfig } from '../types'

const keyOf = (pos: { row: number; col: number }) => `${pos.row}:${pos.col}`

describe('Solver — straightforward stage', () => {
  it('flags the only hidden cell a number can point to', () => {
    const config: ModeConfig = { rows: 3, cols: 3, mines: 1, grid: 'square' }
    const board = new Board(config, Math.random, [{ row: 0, col: 0 }])
    board.reveal({ row: 2, col: 2 }) // floods everything except the mine

    const solver = new Solver('square', config.mines)
    const moves = solver.nextMoves(board.view())

    expect(moves).toEqual([
      { type: 'flag', pos: { row: 0, col: 0 }, stage: 'straightforward' },
    ])
  })

  it('reveals all neighbours once the flags satisfy the count', () => {
    const config: ModeConfig = { rows: 3, cols: 3, mines: 1, grid: 'square' }
    const board = new Board(config, Math.random, [{ row: 0, col: 0 }])
    board.reveal({ row: 1, col: 1 })
    board.toggleFlag({ row: 0, col: 0 })

    const solver = new Solver('square', config.mines)
    const moves = solver.nextMoves(board.view())

    expect(moves).toHaveLength(7)
    expect(moves.every((m) => m.type === 'reveal' && m.stage === 'straightforward')).toBe(true)
    expect(moves.map((m) => keyOf(m.pos))).not.toContain('0:0')
  })

  it('opens with a random guess on a fresh board', () => {
    const config: ModeConfig = { rows: 3, cols: 3, mines: 1, grid: 'square' }
    const board = new Board(config, Math.random, [{ row: 0, col: 0 }])

    const solver = new Solver('square', config.mines, () => 0.5)
    const moves = solver.nextMoves(board.view())

    expect(moves).toHaveLength(1)
    expect(moves[0].stage).toBe('random')
  })
})

describe('Solver — multibox stage', () => {
  const config: ModeConfig = { rows: 2, cols: 3, mines: 2, grid: 'square' }

  it('flags cells forced by the subset rule', () => {
    const board = new Board(config, Math.random, [
      { row: 0, col: 0 },
      { row: 0, col: 2 },
    ])
    board.reveal({ row: 1, col: 0 })
    board.reveal({ row: 1, col: 1 })
    board.reveal({ row: 1, col: 2 })

    const solver = new Solver('square', config.mines)
    const moves = solver.nextMoves(board.view())

    expect(moves.every((m) => m.type === 'flag' && m.stage === 'multibox')).toBe(true)
    expect(moves.map((m) => keyOf(m.pos)).sort()).toEqual(['0:0', '0:2'])
  })

  it('reveals cells the subset rule proves safe', () => {
    const safeConfig: ModeConfig = { rows: 2, cols: 3, mines: 1, grid: 'square' }
    const board = new Board(safeConfig, Math.random, [{ row: 0, col: 0 }])
    board.reveal({ row: 1, col: 0 })
    board.reveal({ row: 1, col: 1 })

    const solver = new Solver('square', safeConfig.mines)
    const moves = solver.nextMoves(board.view())

    expect(moves.every((m) => m.type === 'reveal' && m.stage === 'multibox')).toBe(true)
    expect(moves.map((m) => keyOf(m.pos)).sort()).toEqual(['0:2', '1:2'])
  })
})

describe('Solver — best guess stage', () => {
  it('guesses the hidden cell with the lowest mine probability', () => {
    const config: ModeConfig = { rows: 4, cols: 4, mines: 1, grid: 'square' }
    const board = new Board(config, Math.random, [{ row: 0, col: 0 }])
    board.reveal({ row: 1, col: 1 })

    const solver = new Solver('square', config.mines)
    const moves = solver.nextMoves(board.view())

    expect(moves).toHaveLength(1)
    expect(moves[0].stage).toBe('bestguess')
    // The 1-cell's neighbours carry p=1/8; far cells sit at the 1/15 base rate.
    const nearKeys = ['0:0', '0:1', '0:2', '1:0', '1:2', '2:0', '2:1', '2:2']
    expect(nearKeys).not.toContain(keyOf(moves[0].pos))
  })
})

describe('AiPlayer difficulties', () => {
  const config: ModeConfig = { rows: 2, cols: 3, mines: 2, grid: 'square' }

  const multiboxBoard = () => {
    const board = new Board(config, Math.random, [
      { row: 0, col: 0 },
      { row: 0, col: 2 },
    ])
    board.reveal({ row: 1, col: 0 })
    board.reveal({ row: 1, col: 1 })
    board.reveal({ row: 1, col: 2 })
    return board
  }

  it('pro uses multibox deductions', () => {
    const ai = new AiPlayer('pro', 'square', config.mines)
    const move = ai.nextMove(multiboxBoard().view())
    expect(move?.stage).toBe('multibox')
  })

  it('easy downgrades advanced deductions to a random guess', () => {
    const ai = new AiPlayer('easy', 'square', config.mines, () => 0.1)
    const move = ai.nextMove(multiboxBoard().view())
    expect(move?.stage).toBe('random')
    expect(move?.type).toBe('reveal')
  })

  it('easy still plays straightforward logic', () => {
    const simple: ModeConfig = { rows: 3, cols: 3, mines: 1, grid: 'square' }
    const board = new Board(simple, Math.random, [{ row: 0, col: 0 }])
    board.reveal({ row: 2, col: 2 })

    const ai = new AiPlayer('easy', 'square', simple.mines)
    expect(ai.nextMove(board.view())?.stage).toBe('straightforward')
  })
})
