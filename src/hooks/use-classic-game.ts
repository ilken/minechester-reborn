import { useCallback, useEffect, useRef, useState } from 'react'

import { ClassicGame } from '@/engine/classic-game'
import { MODES } from '@/engine/modes'
import { Solver } from '@/engine/solver'
import type { GridPos, SolverMove } from '@/engine/types'
import { recordClassicResult, type StatsModeId } from '@/storage/stats-store'

import { useGameTimer } from './use-game-timer'
import { useReducedMotion } from './use-reduced-motion'

export interface SolverLogEntry {
  seq: number
  text: string
}

const STAGE_LABELS: Record<SolverMove['stage'], string> = {
  random: 'Random opening guess',
  straightforward: 'Straight Forward pass',
  multibox: 'Multi Box subset rule',
  bestguess: 'Best Guess probability pick',
}

/**
 * Bridges ClassicGame (pure TS) to React: re-renders via a tick counter,
 * runs the timer, animates solver playback and records stats exactly once
 * per finished game (solver-driven games land in the solver stat bucket,
 * as in the original).
 */
export function useClassicGame(mode: StatsModeId) {
  const config = MODES[mode]
  const [game, setGame] = useState(() => new ClassicGame(config))
  const [, setTick] = useState(0)
  const bump = () => setTick((tick) => tick + 1)

  const { elapsedMs, start: startTimer, stop: stopTimer, reset: resetTimer } = useGameTimer()
  const reducedMotion = useReducedMotion()
  const [solverRunning, setSolverRunning] = useState(false)
  const [solverLog, setSolverLog] = useState<SolverLogEntry[]>([])
  const solverUsedRef = useRef(false)
  const recordedRef = useRef(false)

  const settle = useCallback(() => {
    if (!game.isOver || recordedRef.current) return
    recordedRef.current = true
    const finalMs = stopTimer()
    recordClassicResult(mode, game.status === 'won', finalMs, solverUsedRef.current)
    setSolverRunning(false)
  }, [game, mode, stopTimer])

  const reveal = useCallback(
    (pos: GridPos) => {
      if (solverRunning || game.isOver) return
      startTimer()
      game.reveal(pos)
      bump()
      settle()
    },
    [game, settle, solverRunning, startTimer],
  )

  const toggleFlag = useCallback(
    (pos: GridPos) => {
      if (solverRunning || game.isOver) return
      startTimer()
      game.toggleFlag(pos)
      bump()
    },
    [game, solverRunning, startTimer],
  )

  const startSolver = useCallback(() => {
    if (game.isOver || solverRunning) return
    solverUsedRef.current = true
    startTimer()
    setSolverLog([{ seq: 0, text: 'Running Solver Algorithm…' }])
    setSolverRunning(true)
  }, [game, solverRunning, startTimer])

  useEffect(() => {
    if (!solverRunning || game.isOver) return
    const solver = new Solver(config.grid, config.mines)
    const interval = window.setInterval(
      () => {
        const moves = solver.nextMoves(game.board.view())
        if (moves.length === 0) {
          setSolverRunning(false)
          return
        }
        for (const move of moves) {
          if (game.isOver) break
          if (move.type === 'reveal') game.reveal(move.pos)
          else game.toggleFlag(move.pos)
        }
        setSolverLog((log) => [
          ...log,
          { seq: log.length, text: `${STAGE_LABELS[moves[0].stage]} — ${moves.length} move(s)` },
        ])
        bump()
        settle()
      },
      reducedMotion ? 50 : 320,
    )
    return () => window.clearInterval(interval)
  }, [config, game, reducedMotion, settle, solverRunning])

  const newGame = useCallback(() => {
    setGame(new ClassicGame(config))
    setSolverRunning(false)
    setSolverLog([])
    solverUsedRef.current = false
    recordedRef.current = false
    resetTimer()
  }, [config, resetTimer])

  return {
    game,
    elapsedMs,
    reveal,
    toggleFlag,
    newGame,
    solverRunning,
    solverLog,
    startSolver,
  }
}
