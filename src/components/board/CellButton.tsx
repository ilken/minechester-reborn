import { useRef } from 'react'

import type { Cell } from '@/engine/types'

const COUNT_CLASSES = [
  '',
  'text-count-1',
  'text-count-2',
  'text-count-3',
  'text-count-4',
  'text-count-5',
  'text-count-6',
  'text-count-7',
  'text-count-8',
]

const LONG_PRESS_MS = 350

interface CellButtonProps {
  cell: Cell
  disabled: boolean
  onReveal: () => void
  onFlag: () => void
  /** Extra classes for shape or sizing overrides. */
  className?: string
  /** Inline style for shapes like the hex clip-path. */
  style?: React.CSSProperties
}

export function CellButton({
  cell,
  disabled,
  onReveal,
  onFlag,
  className = '',
  style,
}: CellButtonProps) {
  const longPressRef = useRef<number | null>(null)
  const suppressClickRef = useRef(false)

  const clearLongPress = () => {
    if (longPressRef.current !== null) {
      window.clearTimeout(longPressRef.current)
      longPressRef.current = null
    }
  }

  const handlePointerDown = (event: React.PointerEvent) => {
    if (event.pointerType !== 'touch' || disabled) return
    suppressClickRef.current = false
    longPressRef.current = window.setTimeout(() => {
      suppressClickRef.current = true
      onFlag()
    }, LONG_PRESS_MS)
  }

  const handleClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    onReveal()
  }

  const handleContextMenu = (event: React.MouseEvent) => {
    event.preventDefault()
    // Touch long-press already flagged via the pointer timer on most browsers;
    // suppressClickRef guards double-flagging where contextmenu also fires.
    if (!suppressClickRef.current) onFlag()
  }

  let face: React.ReactNode = null
  let paint = 'bg-(--cell-hidden) hover:bg-(--cell-hidden-accent)'

  if (cell.isFlagged) {
    face = (
      <span className="animate-flag-pop text-(--cell-flag)" aria-hidden>
        ⚑
      </span>
    )
  } else if (cell.isRevealed) {
    if (cell.isMine) {
      paint = 'bg-(--cell-mine) animate-cell-reveal'
      face = (
        <span className="text-base-950 text-black/70" aria-hidden>
          ✸
        </span>
      )
    } else if (cell.adjacentMines > 0) {
      paint = 'bg-(--cell-revealed) animate-cell-reveal'
      face = <span className={COUNT_CLASSES[cell.adjacentMines]}>{cell.adjacentMines}</span>
    } else {
      paint = 'bg-(--cell-empty) animate-cell-reveal'
    }
  }

  return (
    <button
      type="button"
      className={`flex touch-manipulation items-center justify-center font-bold select-none ${paint} ${className}`}
      style={style}
      disabled={disabled && !cell.isRevealed}
      aria-label={cellLabel(cell)}
      onPointerDown={handlePointerDown}
      onPointerUp={clearLongPress}
      onPointerLeave={clearLongPress}
      onPointerCancel={clearLongPress}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
    >
      {face}
    </button>
  )
}

function cellLabel(cell: Cell): string {
  const at = `row ${cell.row + 1}, column ${cell.col + 1}`
  if (cell.isFlagged) return `Flagged cell, ${at}`
  if (!cell.isRevealed) return `Hidden cell, ${at}`
  if (cell.isMine) return `Mine, ${at}`
  if (cell.adjacentMines > 0) return `${cell.adjacentMines} adjacent mines, ${at}`
  return `Empty cell, ${at}`
}
