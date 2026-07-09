import { createFileRoute } from '@tanstack/react-router'

import { BoardGrid } from '@/components/board/BoardGrid'
import { GameHud } from '@/components/hud/GameHud'
import { GameOverBanner } from '@/components/hud/GameOverBanner'
import { ScorePanel } from '@/components/versus/ScorePanel'
import { useVersusGame } from '@/hooks/use-versus-game'

export const Route = createFileRoute('/multiplayer')({
  component: MultiplayerPage,
})

function MultiplayerPage() {
  const { game, elapsedMs, reveal, toggleFlag, newGame } = useVersusGame('human')

  const winnerTitle =
    game.winner === null ? 'Noob Draw' : game.winner === 0 ? 'Player 1 Wins!' : 'Player 2 Wins!'

  return (
    <div className="mx-auto flex max-w-2xl animate-fade-up flex-col items-center gap-4">
      <div className="w-full">
        <h1 className="text-2xl font-extralight">
          Multiplayer{' '}
          <span className="text-sm text-on-surface-variant">20×20 · 99 mines · hot seat</span>
        </h1>
        <p className="text-sm text-on-surface-variant">
          Safe moves keep your turn. A mine (−100) or wrong flag (−500) hands it over. Correct flags
          score +500.
        </p>
      </div>

      <ScorePanel
        names={['Player 1', 'Player 2']}
        scores={game.scores}
        turn={game.turn}
        finished={game.finished}
        lastDelta={game.lastDelta}
      />

      <GameHud minesRemaining={game.minesRemaining} elapsedMs={elapsedMs} onNewGame={newGame} />

      {game.finished && (
        <GameOverBanner
          title={winnerTitle}
          won={game.winner !== null}
          detail={`${game.scores[0]} — ${game.scores[1]}`}
          onNewGame={newGame}
        />
      )}

      <BoardGrid
        board={game.board}
        disabled={game.finished}
        onReveal={reveal}
        onFlag={toggleFlag}
      />
    </div>
  )
}
