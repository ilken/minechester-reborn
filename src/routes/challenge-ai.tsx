import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

import { BoardGrid } from '@/components/board/BoardGrid'
import { GameHud } from '@/components/hud/GameHud'
import { GameOverBanner } from '@/components/hud/GameOverBanner'
import { ScorePanel } from '@/components/versus/ScorePanel'
import { useVersusGame } from '@/hooks/use-versus-game'

export const Route = createFileRoute('/challenge-ai')({
  component: ChallengeAiPage,
})

type Difficulty = 'ai-easy' | 'ai-pro'

function ChallengeAiPage() {
  const [difficulty, setDifficulty] = useState<Difficulty>('ai-easy')
  return <ChallengeAi key={difficulty} difficulty={difficulty} onDifficulty={setDifficulty} />
}

function ChallengeAi({
  difficulty,
  onDifficulty,
}: {
  difficulty: Difficulty
  onDifficulty: (difficulty: Difficulty) => void
}) {
  const { game, elapsedMs, isHumanTurn, reveal, toggleFlag, newGame } = useVersusGame(difficulty)

  const winnerTitle =
    game.winner === null ? 'Noob Draw' : game.winner === 0 ? 'You Beat the AI!' : 'Computer Won!'

  return (
    <div className="mx-auto flex max-w-2xl animate-fade-up flex-col items-center gap-4">
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extralight">
            Challenge AI <span className="text-sm text-on-surface-variant">20×20 · 99 mines</span>
          </h1>
          <p className="text-sm text-on-surface-variant">
            The algorithm plays fair — it only sees what you see.
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm text-on-surface-variant">
          Computer level
          <select
            value={difficulty}
            onChange={(event) => onDifficulty(event.target.value as Difficulty)}
            className="border border-outline bg-surface-2 px-2 py-1 text-on-surface"
          >
            <option value="ai-easy">Easy</option>
            <option value="ai-pro">Pro</option>
          </select>
        </label>
      </div>

      <ScorePanel
        names={['You', 'Computer']}
        scores={game.scores}
        turn={game.turn}
        finished={game.finished}
        lastDelta={game.lastDelta}
        aiThinking={!isHumanTurn}
      />

      <GameHud minesRemaining={game.minesRemaining} elapsedMs={elapsedMs} onNewGame={newGame} />

      {game.finished && (
        <GameOverBanner
          title={winnerTitle}
          won={game.winner === 0}
          detail={`${game.scores[0]} — ${game.scores[1]}`}
          onNewGame={newGame}
        />
      )}

      <BoardGrid
        board={game.board}
        disabled={game.finished || !isHumanTurn}
        onReveal={reveal}
        onFlag={toggleFlag}
      />
    </div>
  )
}
