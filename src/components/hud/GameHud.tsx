import { formatTime } from '@/lib/format'

interface GameHudProps {
  minesRemaining: number
  elapsedMs: number
  onNewGame: () => void
  solver?: {
    running: boolean
    onStart: () => void
    disabled: boolean
  }
}

export function GameHud({ minesRemaining, elapsedMs, onNewGame, solver }: GameHudProps) {
  return (
    <div className="flex w-full flex-wrap items-center justify-between gap-3">
      <div className="flex items-baseline gap-5">
        <Readout label="Mines" value={String(minesRemaining)} />
        <Readout label="Time" value={formatTime(elapsedMs)} />
      </div>
      <div className="flex gap-2">
        {solver && (
          <button
            type="button"
            onClick={solver.onStart}
            disabled={solver.disabled || solver.running}
            className="bg-tile-teal px-4 py-2 text-sm font-bold text-white transition-transform duration-150 active:scale-[0.97] disabled:opacity-40"
          >
            {solver.running ? 'Solving…' : 'Solver'}
          </button>
        )}
        <button
          type="button"
          onClick={onNewGame}
          className="bg-accent px-4 py-2 text-sm font-bold text-on-accent transition-transform duration-150 active:scale-[0.97]"
        >
          New Game
        </button>
      </div>
    </div>
  )
}

function Readout({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-xs font-semibold tracking-widest text-on-surface-variant uppercase">
        {label}
      </span>
      <span className="min-w-14 text-2xl font-extralight tabular-nums">{value}</span>
    </div>
  )
}
