import { formatTime } from '@/lib/format'

interface GameOverBannerProps {
  title: string
  won: boolean
  elapsedMs?: number
  detail?: string
  onNewGame: () => void
}

export function GameOverBanner({ title, won, elapsedMs, detail, onNewGame }: GameOverBannerProps) {
  return (
    <div
      role="status"
      className={`flex w-full animate-fade-up flex-wrap items-center justify-between gap-3 border-l-4 bg-surface-2 px-4 py-3 ${
        won ? 'border-success' : 'border-error'
      }`}
    >
      <div>
        <p className="text-lg font-bold">{title}</p>
        <p className="text-sm text-on-surface-variant">
          {detail ?? (elapsedMs !== undefined ? `Time: ${formatTime(elapsedMs)} seconds` : '')}
        </p>
      </div>
      <button
        type="button"
        onClick={onNewGame}
        className="bg-accent px-4 py-2 text-sm font-bold text-on-accent transition-transform duration-150 active:scale-[0.97]"
      >
        Play Again
      </button>
    </div>
  )
}
