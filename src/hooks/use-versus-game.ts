import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { AiPlayer } from '@/engine/ai-player'
import { MODES } from '@/engine/modes'
import type { GridPos } from '@/engine/types'
import { VersusGame } from '@/engine/versus-game'
import { recordChallengeAiResult, recordMultiplayerGame } from '@/storage/stats-store'

import { useGameTimer } from './use-game-timer'

export type Opponent = 'human' | 'ai-easy' | 'ai-pro'

const AI_MOVE_DELAY_MS = 550

/**
 * Bridges VersusGame to React for both hot-seat multiplayer and Challenge
 * AI. When the opponent is an AI it plays player 2: one move at a time on a
 * thinking delay, keeping its turn after safe moves (as the original did)
 * until a mine or wrong flag hands play back.
 */
export function useVersusGame(opponent: Opponent) {
  const [game, setGame] = useState(() => new VersusGame())
  const [tick, setTick] = useState(0)
  const bump = () => setTick((value) => value + 1)

  const { elapsedMs, start: startTimer, stop: stopTimer, reset: resetTimer } = useGameTimer()
  const recordedRef = useRef(false)

  const ai = useMemo(
    () =>
      opponent === 'human'
        ? null
        : new AiPlayer(opponent === 'ai-easy' ? 'easy' : 'pro', 'square', MODES.versus.mines),
    [opponent],
  )

  const settle = useCallback(() => {
    if (!game.finished || recordedRef.current) return
    recordedRef.current = true
    const finalMs = stopTimer()
    if (opponent === 'human') {
      recordMultiplayerGame()
    } else {
      recordChallengeAiResult(game.winner === 0, game.winner === null, finalMs)
    }
  }, [game, opponent, stopTimer])

  const isHumanTurn = opponent === 'human' || game.turn === 0

  const reveal = useCallback(
    (pos: GridPos) => {
      if (game.finished || !isHumanTurn) return
      startTimer()
      game.reveal(pos)
      bump()
      settle()
    },
    [game, isHumanTurn, settle, startTimer],
  )

  const toggleFlag = useCallback(
    (pos: GridPos) => {
      if (game.finished || !isHumanTurn) return
      startTimer()
      game.toggleFlag(pos)
      bump()
      settle()
    },
    [game, isHumanTurn, settle, startTimer],
  )

  // AI turn loop: re-armed by `tick` after every move while the AI keeps its turn.
  useEffect(() => {
    if (!ai || game.finished || game.turn !== 1) return
    const timeout = window.setTimeout(() => {
      const move = ai.nextMove(game.board.view())
      if (!move) return
      startTimer()
      if (move.type === 'reveal') game.reveal(move.pos)
      else game.toggleFlag(move.pos)
      bump()
      settle()
    }, AI_MOVE_DELAY_MS)
    return () => window.clearTimeout(timeout)
  }, [ai, game, settle, startTimer, tick])

  const newGame = useCallback(() => {
    setGame(new VersusGame())
    recordedRef.current = false
    resetTimer()
  }, [resetTimer])

  return {
    game,
    elapsedMs,
    isHumanTurn,
    reveal,
    toggleFlag,
    newGame,
  }
}
