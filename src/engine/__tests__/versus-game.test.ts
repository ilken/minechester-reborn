import { describe, expect, it } from 'vitest'

import type { GridPos, ModeConfig } from '../types'
import { VersusGame } from '../versus-game'

const config: ModeConfig = { rows: 3, cols: 3, mines: 1, grid: 'square' }

const gameWithMineAtOrigin = () =>
  new VersusGame({ config, minePositions: [{ row: 0, col: 0 }] })

describe('VersusGame scoring', () => {
  it('scores +100 × count for a number reveal and keeps the turn', () => {
    const game = gameWithMineAtOrigin()
    game.reveal({ row: 1, col: 1 })
    expect(game.scores).toEqual([100, 0])
    expect(game.turn).toBe(0)
  })

  it('scores an empty flood: +100 per empty and +100 × count per number', () => {
    const game = gameWithMineAtOrigin()
    game.reveal({ row: 2, col: 2 })
    // 5 empties (+500) and three 1-cells (+300) revealed by the cascade.
    expect(game.scores).toEqual([800, 0])
    expect(game.turn).toBe(0)
  })

  it('penalises a mine reveal with −100 and passes the turn', () => {
    const game = gameWithMineAtOrigin()
    game.reveal({ row: 1, col: 1 }) // +100 first so the floor doesn't hide the −100
    game.reveal({ row: 0, col: 0 })
    expect(game.scores).toEqual([0, 0])
    expect(game.turn).toBe(1)
    expect(game.board.cellAt({ row: 0, col: 0 }).isRevealed).toBe(true)
  })

  it('rewards a correct flag with +500 and keeps the turn', () => {
    const game = gameWithMineAtOrigin()
    game.toggleFlag({ row: 0, col: 0 })
    expect(game.scores).toEqual([500, 0])
    expect(game.turn).toBe(0)
    expect(game.board.cellAt({ row: 0, col: 0 }).isFlagged).toBe(true)
  })

  it('penalises a wrong flag with −500, removes it and passes the turn', () => {
    const game = gameWithMineAtOrigin()
    game.reveal({ row: 1, col: 1 }) // +100
    game.toggleFlag({ row: 2, col: 2 })
    expect(game.scores).toEqual([0, 0]) // floored at zero
    expect(game.board.cellAt({ row: 2, col: 2 }).isFlagged).toBe(false)
    expect(game.turn).toBe(1)
  })

  it('never lets a score go below zero', () => {
    const game = gameWithMineAtOrigin()
    game.toggleFlag({ row: 2, col: 2 })
    expect(game.scores[0]).toBe(0)
  })

  it('finishes when every cell is revealed or flagged and picks the higher score', () => {
    const game = gameWithMineAtOrigin()
    game.reveal({ row: 2, col: 2 }) // player 0: +800, board fully revealed except mine
    game.toggleFlag({ row: 0, col: 0 }) // player 0: +500 → finished
    expect(game.finished).toBe(true)
    expect(game.minesRemaining).toBe(0)
    expect(game.winner).toBe(0)
  })

  it('declares a draw on equal scores', () => {
    const game = gameWithMineAtOrigin()
    expect(game.winner).toBeNull()
  })

  it('alternates turns across both players', () => {
    const game = gameWithMineAtOrigin()
    game.toggleFlag({ row: 2, col: 2 }) // player 0 wrong flag → player 1
    expect(game.turn).toBe(1)
    game.reveal({ row: 0, col: 0 }) // player 1 hits the mine → player 0
    expect(game.turn).toBe(0)
  })

  it('emits score deltas for the UI', () => {
    const game = gameWithMineAtOrigin()
    game.reveal({ row: 1, col: 1 })
    expect(game.lastDelta).toMatchObject({ player: 0, points: 100 })
  })
})

describe('VersusGame default board', () => {
  it('plays the original 20×20 / 99-mine configuration', () => {
    const positions: GridPos[] = []
    for (let i = 0; i < 99; i++) {
      positions.push({ row: Math.floor(i / 20), col: i % 20 })
    }
    const game = new VersusGame({ minePositions: positions })
    expect(game.board.config).toMatchObject({ rows: 20, cols: 20, mines: 99 })
    expect(game.minesRemaining).toBe(99)
  })
})
