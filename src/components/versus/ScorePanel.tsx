import type { ScoreDelta } from '@/engine/versus-game'

interface ScorePanelProps {
  names: [string, string]
  scores: [number, number]
  turn: 0 | 1
  finished: boolean
  lastDelta: ScoreDelta | null
  aiThinking?: boolean
}

export function ScorePanel({
  names,
  scores,
  turn,
  finished,
  lastDelta,
  aiThinking = false,
}: ScorePanelProps) {
  return (
    <div className="grid w-full grid-cols-2 gap-3">
      {([0, 1] as const).map((player) => {
        const active = !finished && turn === player
        return (
          <div
            key={player}
            className={`relative border-t-4 bg-surface-2 px-4 py-3 transition-colors duration-200 ${
              active ? 'border-accent' : 'border-transparent opacity-80'
            }`}
          >
            <p className="text-xs font-semibold tracking-widest text-on-surface-variant uppercase">
              {names[player]}
              {active && (
                <span className="ml-2 text-accent normal-case">
                  {aiThinking && player === 1 ? 'thinking…' : 'your turn'}
                </span>
              )}
            </p>
            <p className="text-3xl font-extralight tabular-nums">{scores[player]}</p>
            {lastDelta?.player === player && (
              <span
                key={lastDelta.seq}
                className={`absolute top-3 right-4 animate-score-float text-lg font-bold ${
                  lastDelta.points >= 0 ? 'text-success' : 'text-error'
                }`}
              >
                {lastDelta.points >= 0 ? `+${lastDelta.points}` : lastDelta.points}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
