import type { Board } from '@/engine/board'
import type { GridPos } from '@/engine/types'

import { CellButton } from './CellButton'

interface BoardGridProps {
  board: Board
  disabled: boolean
  shaking?: boolean
  onReveal: (pos: GridPos) => void
  onFlag: (pos: GridPos) => void
}

export function BoardGrid({ board, disabled, shaking = false, onReveal, onFlag }: BoardGridProps) {
  const { cols } = board.config
  const cells = [...board.allCells()]

  return (
    <div
      className={`grid w-full gap-[2px] rounded-sm bg-outline-variant p-[2px] text-[clamp(0.55rem,2.4vw,0.95rem)] ${shaking ? 'animate-mine-shake' : ''}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      onContextMenu={(event) => event.preventDefault()}
    >
      {cells.map((cell) => (
        <CellButton
          key={`${cell.row}:${cell.col}`}
          cell={cell}
          disabled={disabled}
          className="aspect-square"
          onReveal={() => onReveal(cell)}
          onFlag={() => onFlag(cell)}
        />
      ))}
    </div>
  )
}
