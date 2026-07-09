import { describe, expect, it } from 'vitest'

import { ClassicGame } from '../classic-game'
import type { ModeConfig } from '../types'

const config: ModeConfig = { rows: 4, cols: 4, mines: 1, grid: 'square' }

const gameWithMineAtOrigin = () => new ClassicGame(config, Math.random, [{ row: 0, col: 0 }])

describe('ClassicGame', () => {
  it('starts idle and moves to playing on first action', () => {
    const game = gameWithMineAtOrigin()
    expect(game.status).toBe('idle')
    game.reveal({ row: 2, col: 2 })
    expect(game.status).not.toBe('idle')
  })

  it('wins when only mines remain hidden', () => {
    const game = gameWithMineAtOrigin()
    game.reveal({ row: 3, col: 3 })
    expect(game.status).toBe('won')
  })

  it('loses on a mine and exposes the whole board', () => {
    const game = gameWithMineAtOrigin()
    game.reveal({ row: 0, col: 0 })
    expect(game.status).toBe('lost')
    expect(game.board.hiddenCount()).toBe(0)
  })

  it('tracks the flag counter with a floor of zero', () => {
    const game = gameWithMineAtOrigin()
    expect(game.minesRemaining).toBe(1)
    game.toggleFlag({ row: 0, col: 0 })
    expect(game.minesRemaining).toBe(0)
    game.toggleFlag({ row: 0, col: 1 })
    expect(game.minesRemaining).toBe(0)
  })

  it('ignores input after the game is over', () => {
    const game = gameWithMineAtOrigin()
    game.reveal({ row: 0, col: 0 })
    expect(game.reveal({ row: 2, col: 2 }).revealed).toHaveLength(0)
    expect(game.toggleFlag({ row: 3, col: 3 })).toBe('noop')
  })
})
