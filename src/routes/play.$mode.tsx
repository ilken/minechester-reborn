import { createFileRoute, notFound } from '@tanstack/react-router'

import { BoardGrid } from '@/components/board/BoardGrid'
import { GameHud } from '@/components/hud/GameHud'
import { GameOverBanner } from '@/components/hud/GameOverBanner'
import { SolverLog } from '@/components/hud/SolverLog'
import { type ClassicModeId, isClassicMode, MODES } from '@/engine/modes'
import { useClassicGame } from '@/hooks/use-classic-game'
import { useStats } from '@/hooks/use-stats'
import { formatBestTime } from '@/lib/format'

export const Route = createFileRoute('/play/$mode')({
  params: {
    parse: (params) => {
      if (!isClassicMode(params.mode)) throw notFound()
      return { mode: params.mode as ClassicModeId }
    },
  },
  component: ClassicPlayPage,
})

const MODE_TITLES: Record<ClassicModeId, string> = {
  easy: 'Easy',
  medium: 'Medium',
  pro: 'Pro',
}

function ClassicPlayPage() {
  const { mode } = Route.useParams()
  return <ClassicPlay key={mode} mode={mode} />
}

function ClassicPlay({ mode }: { mode: ClassicModeId }) {
  const { game, elapsedMs, reveal, toggleFlag, newGame, solverRunning, solverLog, startSolver } =
    useClassicGame(mode)
  const stats = useStats()
  const config = MODES[mode]

  return (
    <div className="mx-auto flex max-w-xl animate-fade-up flex-col items-center gap-4">
      <div className="flex w-full items-baseline justify-between">
        <h1 className="text-2xl font-extralight">
          {MODE_TITLES[mode]}{' '}
          <span className="text-sm text-on-surface-variant">
            {config.rows}×{config.cols} · {config.mines} mines
          </span>
        </h1>
        <p className="text-sm text-on-surface-variant">
          Best <span className="font-bold">{formatBestTime(stats.classic[mode].bestTimeMs)}</span>
        </p>
      </div>

      <GameHud
        minesRemaining={game.minesRemaining}
        elapsedMs={elapsedMs}
        onNewGame={newGame}
        solver={{ running: solverRunning, onStart: startSolver, disabled: game.isOver }}
      />

      {game.isOver && (
        <GameOverBanner
          title={game.status === 'won' ? 'You Win!' : 'Game Over'}
          won={game.status === 'won'}
          elapsedMs={elapsedMs}
          onNewGame={newGame}
        />
      )}

      <BoardGrid
        board={game.board}
        disabled={game.isOver || solverRunning}
        shaking={game.status === 'lost'}
        onReveal={reveal}
        onFlag={toggleFlag}
      />

      <SolverLog entries={solverLog} />
      <p className="text-xs text-on-surface-variant">
        Left-click to reveal · right-click (or long-press) to flag · click a number to chord
      </p>
    </div>
  )
}
