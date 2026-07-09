import type { Board } from '@/engine/board'
import type { Cell, GridPos } from '@/engine/types'

import { CellButton } from './CellButton'

interface HexBoardGridProps {
  board: Board
  disabled: boolean
  shaking?: boolean
  onReveal: (pos: GridPos) => void
  onFlag: (pos: GridPos) => void
}

const HEX_CLIP = 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'

/**
 * Pointy-top hexagons in offset rows: odd rows shift right half a cell and
 * every row overlaps the previous by a quarter of the hex height, matching
 * the engine's hex neighbour topology.
 */
export function HexBoardGrid({
  board,
  disabled,
  shaking = false,
  onReveal,
  onFlag,
}: HexBoardGridProps) {
  const { rows, cols } = board.config
  const grid: Cell[][] = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => board.cellAt({ row, col })),
  )

  return (
    <div
      className={`w-fit text-[clamp(0.5rem,2vw,0.85rem)] ${shaking ? 'animate-mine-shake' : ''}`}
      style={{ ['--hex' as string]: 'clamp(14px, 4.9vw, 34px)' }}
      onContextMenu={(event) => event.preventDefault()}
    >
      {grid.map((rowCells, row) => (
        <div
          key={row}
          className="flex"
          style={{
            marginLeft: row % 2 === 1 ? 'calc((var(--hex) + 2px) / 2)' : undefined,
            marginTop: row === 0 ? undefined : 'calc(var(--hex) * -0.2887 + 1px)',
          }}
        >
          {rowCells.map((cell) => (
            <div
              key={`${cell.row}:${cell.col}`}
              className="mr-[2px] shrink-0"
              style={{ width: 'var(--hex)', height: 'calc(var(--hex) * 1.1547)' }}
            >
              <CellButton
                cell={cell}
                disabled={disabled}
                onReveal={() => onReveal(cell)}
                onFlag={() => onFlag(cell)}
                className="h-full w-full"
                style={{ clipPath: HEX_CLIP }}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
