import { createFileRoute } from '@tanstack/react-router'

import { HexBoardGrid } from '@/components/board/HexBoardGrid'
import { GameHud } from '@/components/hud/GameHud'
import { GameOverBanner } from '@/components/hud/GameOverBanner'
import { MODES } from '@/engine/modes'
import { useClassicGame } from '@/hooks/use-classic-game'
import { useStats } from '@/hooks/use-stats'
import { formatBestTime } from '@/lib/format'

export const Route = createFileRoute('/hexagonal')({
  component: HexagonalPage,
})

function HexagonalPage() {
  const { game, elapsedMs, reveal, toggleFlag, newGame } = useClassicGame('hex')
  const stats = useStats()
  const config = MODES.hex

  return (
    <div className="mx-auto flex max-w-2xl animate-fade-up flex-col items-center gap-4">
      <div className="flex w-full items-baseline justify-between">
        <h1 className="text-2xl font-extralight">
          Hexagonal{' '}
          <span className="text-sm text-on-surface-variant">
            {config.rows}×{config.cols} · {config.mines} mines
          </span>
        </h1>
        <p className="text-sm text-on-surface-variant">
          Best <span className="font-bold">{formatBestTime(stats.classic.hex.bestTimeMs)}</span>
        </p>
      </div>

      <GameHud minesRemaining={game.minesRemaining} elapsedMs={elapsedMs} onNewGame={newGame} />

      {game.isOver && (
        <GameOverBanner
          title={game.status === 'won' ? 'You Win!' : 'Game Over'}
          won={game.status === 'won'}
          elapsedMs={elapsedMs}
          onNewGame={newGame}
        />
      )}

      <HexBoardGrid
        board={game.board}
        disabled={game.isOver}
        shaking={game.status === 'lost'}
        onReveal={reveal}
        onFlag={toggleFlag}
      />

      <p className="text-xs text-on-surface-variant">
        Six neighbours per cell — same rules, honeycomb minefield
      </p>
    </div>
  )
}
